import { expect } from "chai";
import { ethers } from "hardhat";

describe("NayaayDocumentRegistry", function () {
  let registry: any;
  let owner: any;
  let user: any;
  let verifier: any;

  beforeEach(async function () {
    [owner, user, verifier] = await ethers.getSigners();
    const Registry = await ethers.getContractFactory("NayaayDocumentRegistry");
    registry = await Registry.deploy();
  });

  it("should register a document", async function () {
    const docHash = ethers.id("test_doc");
    await registry.connect(user).registerDocument(docHash, "ipfsHash123", "legal_notice", "{}");
    
    const doc = await registry.getDocument(docHash);
    expect(doc.ipfsHash).to.equal("ipfsHash123");
    expect(doc.owner).to.equal(user.address);
    expect(doc.isVerified).to.be.false;
  });

  it("should verify a document", async function () {
    const docHash = ethers.id("test_doc_verify");
    await registry.connect(user).registerDocument(docHash, "ipfs", "test", "{}");
    
    await registry.addVerifier(verifier.address);
    await registry.connect(verifier).verifyDocument(docHash);
    
    const exists = await registry.verifyDocumentExistence(docHash);
    expect(exists.isVerified).to.be.true;
  });

  it("should record an emergency incident", async function () {
    const incidentHash = ethers.id("sos_1");
    await registry.connect(user).recordEmergencyIncident(incidentHash, "harassment", ["ipfs_photo"]);
    
    const incident = await registry.getIncident(incidentHash);
    expect(incident.incidentType).to.equal("harassment");
    expect(incident.isFIRFiled).to.be.false;
  });

  it("should mark FIR filed", async function () {
    const incidentHash = ethers.id("sos_2");
    await registry.connect(user).recordEmergencyIncident(incidentHash, "assault", []);
    
    await registry.connect(user).markFIRFiled(incidentHash);
    
    const incident = await registry.getIncident(incidentHash);
    expect(incident.isFIRFiled).to.be.true;
  });

  it("should get stats", async function () {
    await registry.connect(user).registerDocument(ethers.id("doc_1"), "ipfs", "type", "{}");
    await registry.connect(user).recordEmergencyIncident(ethers.id("inc_1"), "type", []);
    
    const [docs, incs] = await registry.getStats();
    expect(docs).to.equal(1n);
    expect(incs).to.equal(1n);
  });
});
