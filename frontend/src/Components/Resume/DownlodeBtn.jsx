import React from "react";
import { FiDownload } from "react-icons/fi";
import { useReactToPrint } from "react-to-print";
import { utilizeCoins } from "../../apis/user.api";

const DownlodeBtn = ({ docRef, user, setUser }) => {
  const handlePdf = useReactToPrint({
    contentRef: docRef,
    documentTitle: "fresherAiPdf",
  });

  const handleDownload = async () => {
    try {
        const coinRes = await utilizeCoins({
          coins: 10,
          action: "downlode-pdf",
        });
        setUser((prev) => ({
          ...prev,
          interviewCoin: coinRes?.interviewCoin,
        }));
      handlePdf();
    } catch (error) {
      if (error.response?.status === 403) {
        return alert("Not enough Interview Coins.");
      }
      alert(error.response?.data?.message || "Something went wrong");
    }
  };
  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white "
    >
      <FiDownload />
      Downlode PDF
    </button>
  );
};

export default DownlodeBtn;
