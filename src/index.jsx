/* Kabir Bhai this is main code */
import React, { useState, useEffect } from 'react';
import { Users, Target, Lightbulb, Award, MessageSquare, Sparkles } from 'lucide-react';
import './index.css';

export default function AboutPage() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    
  ];

  const values = [
    {
      icon: <Target size={40} />,
      title: "Our Mission",
      description: "To make debating accessible, fun, and meaningful for everyone - from beginners to professionals, across all topics and formats."
    },
    {
      icon: <Lightbulb size={40} />,
      title: "Innovation First",
      description: "We constantly push boundaries with creative formats, AI-powered judging, and engaging experiences that keep debate exciting."
    },
    {
      icon: <Users size={40} />,
      title: "Community Driven",
      description: "Built by debaters, for debaters. Every decision we make prioritizes our community's growth and satisfaction."
    },
    {
      icon: <Award size={40} />,
      title: "Excellence Always",
      description: "We maintain the highest standards in judging, organization, and recognition to ensure every participant gets the best experience."
    }
  ];

  return (
    <div className="about-page">

      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Trovilly</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#about" className="active">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <section className="hero-section fade-in-section">
        <div className="hero-content">
          <div className="floating-icon">
            <Sparkles size={60} className="sparkle-icon" />
          </div>
          <h1 className="hero-title">
            We're <span className="gradient-text">Reimagining</span> Debate
          </h1>
          <p className="hero-subtitle">
            A global platform built by debaters who refused to accept boring as the standard
          </p>
        </div>
        <div className="hero-background">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </section>

      <section className="story-section fade-in-section">
        <div className="container">
          <div className="section-header">
            <MessageSquare className="section-icon" size={36} />
            <h2>Our Story</h2>
          </div>
          <div className="story-content">
            <div className="story-card card-left">
              <h3>The Spark</h3>
              <p>
                It started with a simple question: <strong>why did debating stop being fun?</strong> We noticed how debates had become confined to the same institutions, same formats, same faces. Yet everywhere around us, people loved sharing opinions - in classrooms, group chats, on the internet.
              </p>
            </div>
            <div className="story-card card-right">
              <h3>The Vision</h3>
              <p>
                What if there was a platform where debating wasn't limited to formal politics or policies - but opened up to <strong>everything people care about?</strong> Movies, AI, pop culture, philosophy, or even hypothetical worlds. A place where anyone could speak, argue, learn, and grow.
              </p>
            </div>
            <div className="story-card card-left">
              <h3>The Revolution</h3>
              <p>
                And so, <strong>Trovilly was born</strong> - a global stage to make debating fun, accessible, and credible again. From creative formats to AI-powered judging, we're redefining what debate can be in the 21st century.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section fade-in-section">
        <div className="container">
          <h2 className="section-title">What Drives Us</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section fade-in-section">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Journey</h2>
            <p>Be part of the debate revolution. Whether you're a participant, adjudicator, or supporter - there's a place for you at Trovilly.</p>
            <div className="cta-buttons">
              <button className="btn-primary">Join as Debater</button>
              <button className="btn-secondary">Become an Adjudicator</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p><strong>Trovilly</strong> - We host debates, but not the boring ones.</p>
          <p>Built by debaters, for debaters.</p>
        </div>
      </footer>
    </div>
  );
}