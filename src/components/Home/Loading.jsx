import '../../style/Loading.css';
import Lottie from "lottie-react";
import loadingAnimation from '../../Images/Books stack.json';

function Loading() {
  return (
    <div className="loading-container">
      <Lottie animationData={loadingAnimation} loop={true} />
      <h2>Loading...</h2>
    </div>
  );
}

export default Loading;