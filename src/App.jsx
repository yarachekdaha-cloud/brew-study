// App.jsx
import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("Home");

  return (
    <>
      <Header page={page} setPage={setPage} />

      {page === "Home" && <Home setPage={setPage} />}
      {page === "Menu" && <Menu />}
      {page === "Booking" && <Booking />}
      {page === "About" && <About />}
      {page === "Contact" && <Contact />}

      <Footer />
    </>
  );
}

function Header({ page, setPage }) {
  const links = ["Home", "Menu", "Booking", "About", "Contact"];

  return (
    <header>
      <div className="container nav">
        <div className="logo">Brew & Study</div>

        <nav>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link}>
                <button
                  className={page === link ? "nav-btn active" : "nav-btn"}
                  onClick={() => setPage(link)}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Home({ setPage }) {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div>
            <h1>A Cozy Coffee Shop Built for Students</h1>
            <p>
              Welcome to Brew & Study — a simple and quiet place for university
              students and teenagers. Enjoy affordable drinks, fast Wi-Fi,
              charging stations, and a peaceful study atmosphere.
            </p>

            <button className="btn" onClick={() => setPage("Booking")}>
              Reserve a Table
            </button>

            <button className="btn btn-light" onClick={() => setPage("Menu")}>
              View Menu
            </button>
          </div>
        </div>
      </section>

      <Section title="Why Students Love Our Coffee Shop">
        <div className="grid-3">
          <Card
            title="Quiet Study Environment"
            text="Designed for concentration, reading, assignments, and group projects without loud distractions."
          />
          <Card
            title="Strong Wi-Fi"
            text="Reliable internet for online lectures, research, and studying with classmates."
          />
          <Card
            title="Affordable Drinks"
            text="Student-friendly prices so everyone can enjoy coffee, snacks, and study time comfortably."
          />
        </div>
      </Section>

      <Section title="Main Features" alt>
        <div className="grid-2">
          <Card
            title="Study Tables"
            text="Single and group tables are available for students who need focus and comfort."
          />
          <Card
            title="Charging Stations"
            text="Many tables include power outlets for laptops, phones, and tablets."
          />
          <Card
            title="Simple Reservation"
            text="Students can reserve their table online before coming to the coffee shop."
          />
          <Card
            title="Teen-Friendly Design"
            text="The website is simple, responsive, and easy to use on both phone and laptop."
          />
        </div>
      </Section>

      <Section title="Popular Student Picks">
        <div className="grid-3">
          <Card
            title="Iced Coffee"
            text="Refreshing and budget-friendly. Perfect for long study sessions."
          />
          <Card
            title="Cappuccino"
            text="A classic choice loved by students during morning lectures and revision time."
          />
          <Card
            title="Chocolate Cookie"
            text="A sweet snack that goes well with coffee while studying with friends."
          />
        </div>
      </Section>
    </>
  );
}

function Menu() {
  return (
    <>
      <Banner title="Our Menu" text="Affordable drinks and snacks for students" />

      <Section>
        <div className="grid-3">
          <MenuCard
            title="Hot Drinks"
            items={[
              ["Espresso", "$2.00"],
              ["Americano", "$2.50"],
              ["Cappuccino", "$3.00"],
              ["Latte", "$3.50"],
              ["Hot Chocolate", "$3.00"],
            ]}
          />

          <MenuCard
            title="Cold Drinks"
            items={[
              ["Iced Coffee", "$3.00"],
              ["Iced Mocha", "$3.50"],
              ["Caramel Frappe", "$4.00"],
              ["Lemon Mint", "$2.50"],
              ["Fresh Orange Juice", "$3.00"],
            ]}
          />

          <MenuCard
            title="Snacks"
            items={[
              ["Croissant", "$2.00"],
              ["Chocolate Cookie", "$1.50"],
              ["Brownie", "$2.50"],
              ["Cheese Sandwich", "$3.50"],
              ["Mini Pizza", "$4.00"],
            ]}
          />
        </div>
      </Section>

      <Section title="Student Offers" alt>
        <div className="grid-2">
          <Card title="Morning Combo" text="Latte + Croissant = $4.50" />
          <Card title="Study Break Combo" text="Iced Coffee + Cookie = $4.00" />
          <Card
            title="Group Offer"
            text="Buy 3 drinks and get 1 free for group study sessions."
          />
          <Card
            title="Exam Week Discount"
            text="10% off selected drinks during exam periods."
          />
        </div>
      </Section>
    </>
  );
}

function Booking() {
  return (
    <>
      <Banner
        title="Book a Study Table"
        text="Reserve your place before you arrive"
      />

      <Section>
        <div className="form-box">
          <form>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone number" required />

            <label>Table Type</label>
            <select required>
              <option value="">Choose table type</option>
              <option>Single Study Table</option>
              <option>Group Table</option>
              <option>Window Table</option>
              <option>Charging Station Table</option>
            </select>

            <label>Number of People</label>
            <select required>
              <option value="">Choose number of people</option>
              <option>1 Person</option>
              <option>2 People</option>
              <option>3 People</option>
              <option>4 People</option>
            </select>

            <label>Reservation Date</label>
            <input type="date" required />

            <label>Reservation Time</label>
            <input type="time" required />

            <label>Notes</label>
            <textarea placeholder="Any special request?"></textarea>

            <button type="submit" className="btn full-btn">
              Submit Reservation
            </button>
          </form>
        </div>
      </Section>

      <Section title="Reservation Tips" alt>
        <div className="grid-3">
          <Card
            title="Come Early"
            text="Morning hours are quieter and ideal for focus and reading."
          />
          <Card
            title="Group Study"
            text="Reserve group tables early if you plan to study with friends."
          />
          <Card
            title="Bring Your Laptop"
            text="Choose a charging station table if you need power access."
          />
        </div>
      </Section>
    </>
  );
}

function About() {
  return (
    <>
      <Banner title="About Us" text="Learn more about our idea and mission" />

      <Section>
        <div className="card">
          <h2 className="small-title">Who We Are</h2>
          <p>
            Brew & Study is a student-focused coffee shop concept created for
            university students and teenagers. The goal is to provide a calm
            environment where students can study, meet friends, and enjoy
            affordable drinks.
          </p>
        </div>
      </Section>

      <Section title="Our Mission" alt>
        <div className="grid-3">
          <Card
            title="Support Students"
            text="We want students to have a comfortable place that supports learning and productivity."
          />
          <Card
            title="Create Comfort"
            text="A warm design, quiet atmosphere, and simple services make the experience better."
          />
          <Card
            title="Keep Prices Low"
            text="Affordable menu options help students enjoy the space without spending too much money."
          />
        </div>
      </Section>

      <Section title="Why This Website Is Useful">
        <div className="grid-2">
          <Card
            title="Clear Navigation"
            text="Users can move easily between home, menu, booking, about, and contact pages."
          />
          <Card
            title="Responsive Design"
            text="The layout adjusts well on laptops, tablets, and mobile phones."
          />
          <Card
            title="Practical Information"
            text="Students can quickly find prices, services, reservation form, and location details."
          />
          <Card
            title="Simple Interface"
            text="The website is beginner-friendly and easy to understand for all users."
          />
        </div>
      </Section>
    </>
  );
}

function Contact() {
  return (
    <>
      <Banner title="Contact Us" text="Find us near campus and stay connected" />

      <Section>
        <div className="grid-2">
          <div className="card">
            <h2 className="small-title">Contact Information</h2>
            <p>
              <strong>Location:</strong> Near the University Campus
            </p>
            <p>
              <strong>Phone:</strong> +961 70 123 456
            </p>
            <p>
              <strong>Email:</strong> brewandstudy@example.com
            </p>
            <p>
              <strong>Opening Hours:</strong> 8:00 AM - 10:00 PM
            </p>
            <p>
              <strong>Wi-Fi Name:</strong> BrewAndStudy_WiFi
            </p>
            <p>
              <strong>Wi-Fi Password:</strong> study2026
            </p>
          </div>

          <div className="card">
            <h2 className="small-title">Send a Message</h2>

            <form>
              <label>Name</label>
              <input type="text" placeholder="Your name" required />

              <label>Email</label>
              <input type="email" placeholder="Your email" required />

              <label>Message</label>
              <textarea
                placeholder="Write your message here..."
                required
              ></textarea>

              <button type="submit" className="btn full-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}

function Banner({ title, text }) {
  return (
    <section className="page-banner">
      <div className="container">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function Section({ title, children, alt }) {
  return (
    <section className={alt ? "section alt-bg" : "section"}>
      <div className="container">
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

function Card({ title, text }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function MenuCard({ title, items }) {
  return (
    <div className="card">
      <h2 className="small-title">{title}</h2>

      {items.map((item, index) => (
        <div className="menu-item" key={index}>
          <span>{item[0]}</span>
          <span>{item[1]}</span>
        </div>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <p>©️ 2026 Brew & Study | Web Programming Project</p>
      </div>
    </footer>
  );
}

export default App;