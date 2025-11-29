import { Lock } from "lucide-react";
import "./systemlock.css";
export default function SystemLock() {
  return (
    <div className=" systemlock ">
      <Lock size={20} className="text-white mb-2" />
      <span className="text-white font-medium text-sm">System Lock</span>
    </div>
  );
}
