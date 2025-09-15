import { useState } from "react";
import { ethers } from "ethers";
import DigitalNotaryProxyABI from "../../artifacts/contracts/DigitalNotaryProxy.sol/DigitalNotaryProxy.json";

export default function Home() {
  const [txHash, setTxHash] = useState("");
  const [nonce, setNonce] = useState(0);
  const [lastTime, setLastTime] = useState("");
  const [loading, setLoading] = useState(false);

  // Replace this with your deployed proxy address
  const proxyAddress = "0x07C0721c59C009e631c59B0E138B4Df6C7698575";

  async function notarizeLastTransaction() {
    if (!window.ethereum) return alert("Please install MetaMask!");
    setLoading(true);

    try {
      // Request account access
      await window.ethereum.request({ method: "eth_requestAccounts" });

      // Ethers v6: connect to MetaMask
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      // Connect to proxy contract
      const proxyContract = new ethers.Contract(proxyAddress, DigitalNotaryProxyABI.abi, signer);

      // Call autoNotarize()
      const tx = await proxyContract.autoNotarize();
      const receipt = await tx.wait();
      setTxHash(receipt.transactionHash);

      // Get updated nonce and last transaction timestamp
      const userAddress = await signer.getAddress();
      const currentNonce = await proxyContract.nonces(userAddress);
      const lastTxTime = await proxyContract.lastTransaction(userAddress);

      setNonce(currentNonce);
      setLastTime(new Date(Number(lastTxTime) * 1000).toLocaleString());
    } catch (err) {
      console.error(err);
      alert("Transaction failed!");
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Digital Notary Proxy</h1>
      <p>Click the button below to notarize your last transaction automatically.</p>
      <button
        onClick={notarizeLastTransaction}
        disabled={loading}
        style={{
          padding: "0.5rem 1rem",
          fontSize: "16px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Processing..." : "Notarize Last Transaction"}
      </button>

      {txHash && (
        <div style={{ marginTop: "1rem" }}>
          <p><strong>Transaction Hash:</strong> {txHash}</p>
          <p><strong>Nonce:</strong> {nonce}</p>
          <p><strong>Last Transaction Timestamp:</strong> {lastTime}</p>
        </div>
      )}
    </div>
  );
}
