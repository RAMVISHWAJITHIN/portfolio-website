import { Link } from "react-router-dom";
import { config } from "../config";
import { useChatBot } from "../context/ChatBotProvider";
import "./styles/CallToAction.css";

const CallToAction = () => {
  const { openChat } = useChatBot();

  return (
    <div className="cta-section">
      <div className="cta-buttons">
        <Link to="/chess" className="cta-btn cta-btn-play" data-cursor="disable">
          Play Chess →
        </Link>

        <button
          type="button"
          className="cta-btn cta-btn-play"
          onClick={openChat}
          data-cursor="disable"
        >
          Chat With AI →
        </button>

        <a
          href={config.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn cta-btn-hire"
          data-cursor="disable"
        >
          Hire Me →
        </a>
      </div>
    </div>
  );
};

export default CallToAction;
