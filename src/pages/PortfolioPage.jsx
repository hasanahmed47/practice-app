import { useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import QuestionCard from "../components/QuestionCard";
import Q1_RemoveDuplicates from "../questions/Q1_RemoveDuplicates";
import Q2_ReverseString from "../questions/Q2_ReverseString";
import Q3_EvenOdd from "../questions/Q3_EvenOdd";
import Q4_LargestNumber from "../questions/Q4_LargestNumber";
import Q5_Vowels from "../questions/Q5_Vowels";
import Q6_Capitalize from "../questions/Q6_Capitalize";
import Q7_RemoveFalsy from "../questions/Q7_RemoveFalsy";
import Q8_ArraySum from "../questions/Q8_ArraySum";
import Q9_MissingNumbers from "../questions/Q9_MissingNumbers";
import "./PortfolioPage.css";

const questions = [
  { id: 1, title: "Remove Duplicates", subtitle: "Remove duplicate numbers from array", tag: "Arrays", difficulty: "Easy", component: Q1_RemoveDuplicates },
  { id: 2, title: "Reverse String", subtitle: "Reverse string from variable", tag: "Strings", difficulty: "Easy", component: Q2_ReverseString },
  { id: 3, title: "Even / Odd", subtitle: "Filter even & odd numbers from array", tag: "Arrays", difficulty: "Easy", component: Q3_EvenOdd },
  { id: 4, title: "Largest Number", subtitle: "Find largest number from array", tag: "Arrays", difficulty: "Easy", component: Q4_LargestNumber },
  { id: 5, title: "Count Vowels", subtitle: "Check how many vowels in a variable", tag: "Strings", difficulty: "Medium", component: Q5_Vowels },
  { id: 6, title: "Capitalize Letters", subtitle: "Capitalize first letter of each word", tag: "Strings", difficulty: "Easy", component: Q6_Capitalize },
  { id: 7, title: "Remove Falsy", subtitle: "Remove falsy values from arrays", tag: "Arrays", difficulty: "Medium", component: Q7_RemoveFalsy },
  { id: 8, title: "Array Sum", subtitle: "Add all numbers in an array", tag: "Math", difficulty: "Easy", component: Q8_ArraySum },
  { id: 9, title: "Missing Numbers", subtitle: "Find missing numbers from array", tag: "Logic", difficulty: "Hard", component: Q9_MissingNumbers },
];

export default function PortfolioPage({ user, onLogout }) {
  const [activeQ, setActiveQ] = useState(null);
  const [solved, setSolved] = useState([]);

  const markSolved = (id) => {
    if (!solved.includes(id)) setSolved([...solved, id]);
  };

  const diffColor = { Easy: "tag-green", Medium: "tag-purple", Hard: "tag-pink", Advanced: "tag-pink" };

  return (
    <div className="portfolio-page">
      <div className="portfolio-bg">
        <div className="bg-orb bg-orb1" />
        <div className="bg-orb bg-orb2" />
      </div>

      <Navbar user={user} onLogout={onLogout} solved={solved.length} total={questions.length} />

      <main className="portfolio-main">
        <HeroSection user={user} solved={solved.length} total={questions.length} />

        <section className="questions-section">
          <div className="section-header fade-up">
            <div className="section-label">
              <span className="tag tag-purple">HSN Platform</span>
            </div>
            <h2 className="section-title">Practice Questions</h2>
            <p className="section-sub">Click any card to run it interactively. Each challenge is live and editable.</p>
          </div>

          <div className="questions-grid">
            {questions.map((q, i) => (
              <QuestionCard
                key={q.id}
                q={q}
                index={i}
                isActive={activeQ === q.id}
                isSolved={solved.includes(q.id)}
                diffColor={diffColor[q.difficulty]}
                onToggle={() => setActiveQ(activeQ === q.id ? null : q.id)}
                onSolve={() => markSolved(q.id)}
              />
            ))}
          </div>
        </section>

        <footer className="portfolio-footer">
          <p>Built with <span className="gradient-text">React + Vite</span> · JS Practice Platform</p>
        </footer>
      </main>
    </div>
  );
}
