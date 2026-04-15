// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

contract NayaayDocumentRegistry {
    address public owner;

    uint256 public totalDocuments;
    uint256 public totalIncidents;

    struct Document {
        bytes32 documentHash;
        string ipfsHash;
        address owner;
        uint256 timestamp;
        string documentType;
        bool isVerified;
        string metadata;
    }

    struct EmergencyIncident {
        bytes32 incidentHash;
        address reporter;
        uint256 timestamp;
        string incidentType;
        string[] evidenceIPFSHashes;
        bool isFIRFiled;
    }

    mapping(bytes32 => Document) public documents;
    mapping(address => bytes32[]) public userDocuments;

    mapping(bytes32 => EmergencyIncident) public incidents;
    mapping(address => bytes32[]) public userIncidents;

    mapping(address => bool) public authorizedVerifiers;

    event DocumentRegistered(bytes32 indexed documentHash, address indexed owner, string documentType, uint256 timestamp);
    event DocumentVerified(bytes32 indexed documentHash, address indexed verifier);
    event EmergencyIncidentRecorded(bytes32 indexed incidentHash, address indexed reporter, string incidentType, uint256 timestamp);
    event FIRFiled(bytes32 indexed incidentHash);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call");
        _;
    }

    modifier onlyAuthorizedVerifier() {
        require(msg.sender == owner || authorizedVerifiers[msg.sender], "Not authorized");
        _;
    }

    constructor() {
        owner = msg.sender;
        authorizedVerifiers[msg.sender] = true;
    }

    function registerDocument(bytes32 _documentHash, string memory _ipfsHash, string memory _documentType, string memory _metadata) public {
        require(documents[_documentHash].timestamp == 0, "Document already exists");

        documents[_documentHash] = Document({
            documentHash: _documentHash,
            ipfsHash: _ipfsHash,
            owner: msg.sender,
            timestamp: block.timestamp,
            documentType: _documentType,
            isVerified: false,
            metadata: _metadata
        });

        userDocuments[msg.sender].push(_documentHash);
        totalDocuments++;

        emit DocumentRegistered(_documentHash, msg.sender, _documentType, block.timestamp);
    }

    function verifyDocument(bytes32 _documentHash) public onlyAuthorizedVerifier {
        require(documents[_documentHash].timestamp != 0, "Document not found");
        documents[_documentHash].isVerified = true;
        emit DocumentVerified(_documentHash, msg.sender);
    }

    function getDocument(bytes32 _documentHash) public view returns (Document memory) {
        require(documents[_documentHash].timestamp != 0, "Document not found");
        return documents[_documentHash];
    }

    function verifyDocumentExistence(bytes32 _documentHash) public view returns (bool exists, address ownerAddress, uint256 timestamp, string memory ipfsHash, bool isVerified) {
        Document memory doc = documents[_documentHash];
        if (doc.timestamp == 0) {
            return (false, address(0), 0, "", false);
        }
        return (true, doc.owner, doc.timestamp, doc.ipfsHash, doc.isVerified);
    }

    function getUserDocuments(address _user) public view returns (bytes32[] memory) {
        return userDocuments[_user];
    }

    function recordEmergencyIncident(bytes32 _incidentHash, string memory _incidentType, string[] memory _evidenceIPFSHashes) public {
        require(incidents[_incidentHash].timestamp == 0, "Incident already exists");

        incidents[_incidentHash] = EmergencyIncident({
            incidentHash: _incidentHash,
            reporter: msg.sender,
            timestamp: block.timestamp,
            incidentType: _incidentType,
            evidenceIPFSHashes: _evidenceIPFSHashes,
            isFIRFiled: false
        });

        userIncidents[msg.sender].push(_incidentHash);
        totalIncidents++;

        emit EmergencyIncidentRecorded(_incidentHash, msg.sender, _incidentType, block.timestamp);
    }

    function markFIRFiled(bytes32 _incidentHash) public {
        require(incidents[_incidentHash].timestamp != 0, "Incident not found");
        require(incidents[_incidentHash].reporter == msg.sender, "Only reporter can mark FIR");
        
        incidents[_incidentHash].isFIRFiled = true;
        emit FIRFiled(_incidentHash);
    }

    function getIncident(bytes32 _incidentHash) public view returns (EmergencyIncident memory) {
        require(incidents[_incidentHash].timestamp != 0, "Incident not found");
        return incidents[_incidentHash];
    }

    function getUserIncidents(address _user) public view returns (bytes32[] memory) {
        return userIncidents[_user];
    }

    function addVerifier(address _verifier) public onlyOwner {
        authorizedVerifiers[_verifier] = true;
    }

    function removeVerifier(address _verifier) public onlyOwner {
        authorizedVerifiers[_verifier] = false;
    }

    function getStats() public view returns (uint256, uint256) {
        return (totalDocuments, totalIncidents);
    }
}
