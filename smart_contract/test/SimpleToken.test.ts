import { loadFixture, time } from "@nomicfoundation/hardhat-network-helpers";
import { expect } from "chai";
import { ethers } from "hardhat";
import type { SimpleToken } from "../typechain-types";

describe("SimpleToken", function () {
  async function deploySimpleTokenFixture() {
    const [owner, alice, bob] = await ethers.getSigners();

    const factory = await ethers.getContractFactory("SimpleToken");
    const token = (await factory.deploy()) as SimpleToken;
    await token.waitForDeployment();

    const maxSupply = await token.MAX_SUPPLY();
    const tokenAmount = await token.TOKEN_AMOUNT();
    const claimInterval = await token.CLAIM_INTERVAL();

    return { token, owner, alice, bob, maxSupply, tokenAmount, claimInterval };
  }

  describe("Deployment", function () {
    it("sets name, symbol, owner, and constants", async function () {
      const { token, owner, maxSupply, tokenAmount, claimInterval } = await loadFixture(deploySimpleTokenFixture);

      expect(await token.name()).to.equal("SimpleToken");
      expect(await token.symbol()).to.equal("SMT");
      expect(await token.owner()).to.equal(owner.address);

      expect(maxSupply).to.equal(10_000_000n * 10n ** 18n);
      expect(tokenAmount).to.equal(100n * 10n ** 18n);
      expect(claimInterval).to.equal(24n * 60n * 60n);
      expect(await token.totalSupply()).to.equal(0n);
    });
  });

  describe("requestToken", function () {
    it("mints TOKEN_AMOUNT, sets lastClaimTime, and emits TokensRequested", async function () {
      const { token, alice, tokenAmount } = await loadFixture(deploySimpleTokenFixture);

      const tx = await token.connect(alice).requestToken();
      await expect(tx).to.emit(token, "TokensRequested").withArgs(alice.address, tokenAmount);

      expect(await token.balanceOf(alice.address)).to.equal(tokenAmount);
      expect(await token.totalSupply()).to.equal(tokenAmount);

      const lastClaim = await token.lastClaimTime(alice.address);
      expect(lastClaim).to.be.gt(0n);
    });

    it("reverts if user claims again before interval", async function () {
      const { token, alice } = await loadFixture(deploySimpleTokenFixture);

      await token.connect(alice).requestToken();

      await expect(token.connect(alice).requestToken()).to.be.revertedWith(
        "You can't use tooken yet. wait 24hours betweeen claims"
      );
    });

    it("allows claim again after CLAIM_INTERVAL", async function () {
      const { token, alice, tokenAmount, claimInterval } = await loadFixture(deploySimpleTokenFixture);

      await token.connect(alice).requestToken();
      const firstClaim = await token.lastClaimTime(alice.address);

      await time.increaseTo(firstClaim + claimInterval);

      await expect(token.connect(alice).requestToken())
        .to.emit(token, "TokensRequested")
        .withArgs(alice.address, tokenAmount);

      expect(await token.balanceOf(alice.address)).to.equal(tokenAmount * 2n);
    });

    it("reverts when faucet mint would exceed max supply", async function () {
      const { token, owner, alice, maxSupply } = await loadFixture(deploySimpleTokenFixture);

      await token.connect(owner).mint(owner.address, maxSupply);

      await expect(token.connect(alice).requestToken()).to.be.revertedWith(
        "Token requested can not exceed the max supply"
      );
    });
  });

  describe("mint", function () {
    it("allows only owner to mint", async function () {
      const { token, alice } = await loadFixture(deploySimpleTokenFixture);

      await expect(token.connect(alice).mint(alice.address, 1n))
        .to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount")
        .withArgs(alice.address);
    });

    it("owner mints and emits TokensMinted", async function () {
      const { token, owner, bob } = await loadFixture(deploySimpleTokenFixture);

      const amount = 500n * 10n ** 18n;

      await expect(token.connect(owner).mint(bob.address, amount))
        .to.emit(token, "TokensMinted")
        .withArgs(bob.address, amount);

      expect(await token.balanceOf(bob.address)).to.equal(amount);
      expect(await token.totalSupply()).to.equal(amount);
    });

    it("reverts when mint exceeds max supply", async function () {
      const { token, owner, maxSupply } = await loadFixture(deploySimpleTokenFixture);

      await token.connect(owner).mint(owner.address, maxSupply);

      await expect(token.connect(owner).mint(owner.address, 1n)).to.be.revertedWith(
        "mint exceeded max supply"
      );
    });
  });

  describe("view helpers", function () {
    it("timeUntilNextClaim returns 0 before first claim", async function () {
      const { token, alice } = await loadFixture(deploySimpleTokenFixture);
      expect(await token.timeUntilNextClaim(alice.address)).to.equal(0n);
    });

    it("timeUntilNextClaim decreases after claim and returns 0 after interval", async function () {
      const { token, alice, claimInterval } = await loadFixture(deploySimpleTokenFixture);

      await token.connect(alice).requestToken();

      const remaining = await token.timeUntilNextClaim(alice.address);
      expect(remaining).to.be.gt(0n);
      expect(remaining).to.be.lte(claimInterval);

      const lastClaim = await token.lastClaimTime(alice.address);
      await time.increaseTo(lastClaim + claimInterval);

      expect(await token.timeUntilNextClaim(alice.address)).to.equal(0n);
    });

    it("canClaim is true before first claim, false during cooldown, true after cooldown", async function () {
      const { token, alice, claimInterval } = await loadFixture(deploySimpleTokenFixture);

      expect(await token.canClaim(alice.address)).to.equal(true);

      await token.connect(alice).requestToken();
      expect(await token.canClaim(alice.address)).to.equal(false);

      const lastClaim = await token.lastClaimTime(alice.address);
      await time.increaseTo(lastClaim + claimInterval);

      expect(await token.canClaim(alice.address)).to.equal(true);
    });
  });
});