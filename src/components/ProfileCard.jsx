function ProfileCard(props) {
  return (
    <div>
      <img
        src={props.image}
        alt="Profile"
        width="200"
      />

      <h1>{props.name}</h1>

      <p>{props.bio}</p>
    </div>
  );
}

export default ProfileCard;
