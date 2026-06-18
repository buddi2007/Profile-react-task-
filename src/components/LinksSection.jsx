function LinksSection(props) {
  return (
    <div>
      <h2>Links</h2>

      <a href={props.github}>
        GitHub
      </a>

      <br />

      <a href={props.instagram}>
        Instagram
      </a>
    </div>
  );
}

export default LinksSection;
