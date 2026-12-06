// Daftar avatar & gender yang bisa dipilih pengguna.
// Gambar avatar ada di public/avatars/<id>.png

export const AVATARS = [
  { id: "avatar1", label: "Avatar Jingga" },
  { id: "avatar2", label: "Avatar Sakura" },
  { id: "avatar3", label: "Avatar Salju" },
];

export const DEFAULT_AVATAR = "avatar1";

// Gender hanya ditampilkan dengan simbol emoji
export const GENDERS = [
  { id: "cewek", emoji: "👩🏻", label: "Cewek" },
  { id: "cowok", emoji: "👨🏻", label: "Cowok" },
];

export const genderEmoji = (gender) =>
  GENDERS.find((item) => item.id === gender)?.emoji || "";

export function Avatar({ avatar, size = 34, className = "" }) {
  const item = AVATARS.find((a) => a.id === avatar) || AVATARS[0];
  return (
    <img
      src={`/avatars/${item.id}.png`}
      alt={item.label}
      width={size}
      height={size}
      className={`avatar-img ${className}`}
      style={{ display: "block", borderRadius: "50%", objectFit: "cover" }}
      draggable={false}
    />
  );
}
