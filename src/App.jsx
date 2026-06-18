import ProfileCard from "./components/ProfileCard";
import SkillBadge from "./components/SkillBadge";
import LinksSection from "./components/LinksSection";
import profile from "./assets/profile.jpg.jpeg";

function App() {
  return (
    <div>
      <ProfileCard
        name="Reshmitha"
        bio="BTech CSE Student at IIT Bhilai"
        image={profile}
      />

      <h2>Skills</h2>

      <SkillBadge skill="HTML" />
      <SkillBadge skill="CSS" />
      <SkillBadge skill="JavaScript" />
      <SkillBadge skill="React" />

      <LinksSection
        github="https://github.com/buddi2007"
        instagram="https://www.instagram.com/reshmitha_polinedi"
      />
    </div>
  );
}

export default App;
