import { useState } from "react";
import useAuth from "../../hooks/useAuth";

// Pop up shown to every new user. It cannot be closed without choosing.
const RoleModal = () => {
  const { needsRole, saveRole, signOutUser } = useAuth();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  if (!needsRole) return null;

  const choose = (role) => {
    setSaving(true);
    setError("");
    saveRole(role)
      .catch((e) => setError(e.message))
      .finally(() => setSaving(false));
  };

  return (
    <div className="modal modal-open" role="dialog" aria-modal="true">
      <div className="modal-box text-center">
        <h3 className="font-bold text-2xl text-primary">Who are you?</h3>
        <p className="py-3">Choose carefully. You cannot change this later.</p>
        <div className="flex flex-col gap-3">
          <button
            className="btn btn-primary"
            disabled={saving}
            onClick={() => choose("farmer")}
          >
            Are you a farmer?
          </button>
          <button
            className="btn btn-secondary"
            disabled={saving}
            onClick={() => choose("bidder")}
          >
            Are you a bidder?
          </button>
        </div>
        {error && <p className="text-error mt-3">{error}</p>}
        <button className="btn btn-ghost btn-sm mt-4" onClick={signOutUser}>
          Sign out
        </button>
      </div>
    </div>
  );
};

export default RoleModal;
