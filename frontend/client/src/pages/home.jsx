import benefits from "../data/benifits";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Button from "../components/ui/Buttons";
import writeIcon from "../assets/write.png";

function Home() {
  const navigate = useNavigate();
  const [benefitQuery, setBenefitQuery] = useState("");

  useEffect(() => {
    document.title = "Home";

    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) {
      favicon.href = writeIcon;
      favicon.type = "image/png";
    }
  }, []);

  const normalizedQuery = benefitQuery.trim().toLowerCase();
  const filteredBenefits = benefits.filter((item) =>
    `${item.title} ${item.description}`.toLowerCase().includes(normalizedQuery),
  );
  return (
    <>
      <header>
        <h1 className="main-header">Welcome to our Note App</h1>
        <p className="tagline">Search,Explore,and Add Notes on Dashboard</p>
      </header>

      <div className="container">
        <h2 className="tagline-2">Save Secured and your own notebook</h2>
        <p className="sub-tagline">Add your Notes,Manage them</p>
      </div>

      <div className="section">
        <section className="section-420">
          <h2 className="about">About us</h2>
          <p className="class">
            Our note app is a simple, secure, and organized space for capturing
            the ideas that matter in everyday life. From quick reminders and
            study notes to creative thoughts and important plans, it helps you
            write, manage, and find information whenever you need it. The
            dashboard keeps your notes easy to explore, update, and organize,
            while a clean interface allows you to focus on what you are
            creating. Whether you are working independently or planning for a
            busy day, our goal is to turn scattered information into a personal
            notebook that feels clear, reliable, and easy to use. We believe
            ideas deserve a thoughtful place to grow, and this app is designed
            to help you keep every important thought within reach.
          </p>
        </section>
      </div>

      <div className="classname">
        <h2 className="search">Search for our Benifits and features</h2>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="benefit-search">
            <input
              id="benefit-search"
              type="text"
              className="search-notes"
              placeholder="Search for the Benifits"
              value={benefitQuery}
              onChange={(event) => setBenefitQuery(event.target.value)}
            />
          </label>
        </form>

        {filteredBenefits.length > 0 ? (
          filteredBenefits.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))
        ) : (
          <p>No result found</p>
        )}
      </div>

        <div className="buttons">
            <Button onClick={() => navigate({ to: "/dashboard" })}>
              To Dashboard
            </Button>
        </div>
    </>
  );
}

export default Home;
