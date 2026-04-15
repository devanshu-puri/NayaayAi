import { ethers } from 'ethers';
import { createHash } from 'crypto';
import dotenv from 'dotenv';
import axios from 'axios';
import FormData from 'form-data';

dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.POLYGON_RPC_URL);
const wallet = new ethers.Wallet(process.env.POLYGON_PRIVATE_KEY || '0x0000000000000000000000000000000000000000000000000000000000000000', provider);

// ABI for NayaayDocumentRegistry
const contractABI = [
  "function registerDocument(bytes32 _documentHash, string _ipfsHash, string _documentType, string _metadata) public",
  "function verifyDocumentExistence(bytes32 _documentHash) public view returns (bool exists, address ownerAddress, uint256 timestamp, string ipfsHash, bool isVerified)",
  "function recordEmergencyIncident(bytes32 _incidentHash, string _incidentType, string[] _evidenceIPFSHashes) public"
];

const registryContract = new ethers.Contract(process.env.CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000', contractABI, wallet);

export async function uploadToIPFS(fileBuffer: Buffer, fileName: string): Promise<string> {
  const formData = new FormData();
  formData.append('file', fileBuffer, fileName);

  try {
    const response = await axios.post('https://api.nft.storage/upload', formData, {
      headers: {
        'Authorization': `Bearer ${process.env.NFTSTORAGE_API_KEY}`,
        ...formData.getHeaders()
      }
    });
    return response.data.value.cid;
  } catch (error) {
    console.error('IPFS upload failed', error);
    throw new Error('Failed to upload to IPFS');
  }
}

export function generateFileHash(fileBuffer: Buffer): string {
  const hash = createHash('sha256').update(fileBuffer).digest('hex');
  return `0x${hash}`;
}

export async function registerDocumentOnChain(documentHash: string, ipfsHash: string, documentType: string, metadata: any) {
  const tx = await registryContract.registerDocument(documentHash, ipfsHash, documentType, JSON.stringify(metadata));
  const receipt = await tx.wait();
  return receipt.hash;
}

export async function recordEmergencyIncidentOnChain(incidentHash: string, incidentType: string, evidenceIPFSHashes: string[]) {
  const tx = await registryContract.recordEmergencyIncident(incidentHash, incidentType, evidenceIPFSHashes);
  const receipt = await tx.wait();
  return receipt.hash;
}
