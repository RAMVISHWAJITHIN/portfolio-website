
import { Link } from "react-router-dom";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineSwatch,
} from "react-icons/hi2";
import { GiChessPawn } from "react-icons/gi";
import { useAppearance } from "../context/AppearanceProvider";
import { useChatBot } from "../context/ChatBotProvider";

interface NavbarActionsProps {
  showChess?: boolean;
  showLabels?: boolean;
  onAction?: () => void;
}

const NavbarActions = ({
  showChess = true,
  showLabels = true,
  onAction,
}: NavbarActionsProps) => {
  const { openChat } = useChatBot();
  const { toggleSettings, isSettingsOpen } = useAppearance();

  const handleChat = () => {
    openChat();
    onAction?.();
  };

  const handleAppearance = () => {
    toggleSettings();
    onAction?.();
  };


  return (
    <div className={`navbar-actions ${showLabels ? "has-labels" : "is-compact"}`}>
      <button
        type="button"
        className="navbar-action"
        onClick={handleChat}
        aria-label="Try AI Bot"
        data-cursor="disable"
      >
        <HiOutlineChatBubbleLeftRight aria-hidden="true" />
        <span>Try AI Bot</span>
      </button>

      <button
        type="button"
        className="navbar-action navbar-action-appearance"
        onClick={handleAppearance}
        aria-label="Appearance"
        aria-expanded={isSettingsOpen}
        aria-haspopup="dialog"
        data-appearance-toggle
        data-cursor="disable"
      >
        <HiOutlineSwatch aria-hidden="true" />
        <span>Appearance</span>
      </button>

      {showChess && (
        <Link
          to="/chess"
          className="navbar-action"
          aria-label="Play Chess"
          data-cursor="disable"
          onClick={onAction}
        >
          <GiChessPawn aria-hidden="true" />
          <span>Play Chess</span>
        </Link>
      )}
    </div>
  );

};

export default NavbarActions;
