import imgUrl from "./assets/snow.png";
export default function ProfilePicture() {
  const handleClick = (e) => (e.target.style.display = "none");
  return <img onClick={handleClick} src={imgUrl} />;
}
