import { useState } from 'react';
import { ChevronDown, Pencil } from 'lucide-react';

const genderOptions = ['Laki-laki', 'Perempuan'];
const countryOptions = ['Indonesia', 'Malaysia', 'Singapura', 'Thailand', 'Filipina', 'Vietnam'];

export default function Profil() {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    gender: '',
    country: '',
    address: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header: avatar + name + email + edit */}
        <div style={styles.header}>
          <div style={styles.avatarWrapper}>
            <img
              src="https://i.pravatar.cc/80?img=47"
              alt="avatar"
              style={styles.avatar}
            />
          </div>

          <div style={styles.userInfo}>
            <p style={styles.userName}>Alexa Rawles</p>
            <p style={styles.userEmail}>alexarawles@gmail.com</p>
          </div>

          <button
            style={styles.editBtn}
            onClick={() => setIsEditing((v) => !v)}
          >
            {isEditing ? (
              <>
                <Pencil size={14} style={{ marginRight: 6 }} />
                Editing
              </>
            ) : (
              'Edit'
            )}
          </button>
        </div>

        {/* Form */}
        <div style={styles.form}>
          {/* Row 1: Full Name + Phone */}
          <div style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Your Full Name"
                style={styles.input}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>No Handphone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Your no handphone"
                style={styles.input}
              />
            </div>
          </div>

          {/* Row 2: Gender + Country */}
          <div style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Gender</label>
              <div style={styles.selectWrapper}>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  disabled={!isEditing}
                  style={styles.select}
                >
                  <option value="" disabled>Your Gender</option>
                  {genderOptions.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                <ChevronDown size={16} style={styles.chevron} />
              </div>
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Country</label>
              <div style={styles.selectWrapper}>
                <select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  disabled={!isEditing}
                  style={styles.select}
                >
                  <option value="" disabled>Your Country</option>
                  {countryOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown size={16} style={styles.chevron} />
              </div>
            </div>
          </div>

          {/* Row 3: Address */}
          <div style={styles.fieldGroupFull}>
            <label style={styles.label}>Alamat</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Your Address"
              rows={5}
              style={styles.textarea}
            />
          </div>
        </div>

        {/* Save Button */}
        <button
          style={{
            ...styles.saveBtn,
            opacity: isEditing ? 1 : 0.85,
            cursor: isEditing ? 'pointer' : 'default',
          }}
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f0f0f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 16px',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  card: {
    width: '100%',
    maxWidth: 920,
    backgroundColor: '#d9d9d9',
    borderRadius: 20,
    padding: '28px 36px 0 36px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },

  /* header */
  header: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 28,
    gap: 14,
  },
  avatarWrapper: {
    width: 72,
    height: 72,
    borderRadius: '50%',
    overflow: 'hidden',
    flexShrink: 0,
    border: '3px solid #bbb',
  },
  avatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: '#111',
  },
  userEmail: {
    margin: '2px 0 0',
    fontSize: 13,
    color: '#555',
  },
  editBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 24px',
    backgroundColor: '#2b2b2b',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    marginLeft: 'auto',
  },

  /* form */
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 20,
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  fieldGroupFull: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: '#333',
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    border: 'none',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    fontSize: 13,
    color: '#333',
    outline: 'none',
    boxSizing: 'border-box',
  },
  selectWrapper: {
    position: 'relative',
  },
  select: {
    width: '100%',
    padding: '11px 36px 11px 14px',
    border: 'none',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    fontSize: 13,
    color: '#777',
    outline: 'none',
    appearance: 'none',
    cursor: 'pointer',
    boxSizing: 'border-box',
  },
  chevron: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#888',
    pointerEvents: 'none',
  },
  textarea: {
    width: '100%',
    padding: '12px 14px',
    border: 'none',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    fontSize: 13,
    color: '#333',
    outline: 'none',
    resize: 'vertical',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
  },

  /* save */
  saveBtn: {
    display: 'block',
    width: 'calc(100% + 72px)',
    marginLeft: -36,
    marginTop: 28,
    padding: '18px 0',
    backgroundColor: '#2b2b2b',
    color: '#fff',
    border: 'none',
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: '0.04em',
  },
};
