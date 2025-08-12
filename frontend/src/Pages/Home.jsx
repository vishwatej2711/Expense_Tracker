import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaChartLine, FaWallet, FaRegCreditCard, FaRegChartBar, FaChartPie, FaUserCircle } from 'react-icons/fa';
import img from './../img/investing_img.svg'

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaWallet />,
      title: 'Track Expenses',
      description: 'Easily log and categorize your daily expenses'
    },
    {
      icon: <FaChartLine />,
      title: 'Visualize Spending',
      description: 'See where your money goes with intuitive charts'
    },
    {
      icon: <FaRegCreditCard />,
      title: 'Budget Planning',
      description: 'Set budgets and get alerts when you exceed them'
    },
    {
      icon: <FaRegChartBar />,
      title: 'Financial Reports',
      description: 'Generate detailed reports of your spending habits'
    }
  ];

  return (
    <HomeStyled>
      <Navbar>
        <div className="logo">
          <FaChartPie className="logo-icon" />
          <span>ExpenseTracker</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#about">About</a>
          <button className="login-btn" onClick={() => navigate('/login')}>
            <FaUserCircle /> Login
          </button>
        </div>
      </Navbar>

      <div className="hero-section">
        <div className="content">
          <div className="badge">Smart Money Management</div>
          <h1>Take Control of Your Finances</h1>
          <p>Track, analyze, and optimize your spending with our powerful expense tracker. Get insights into your financial habits and make informed decisions.</p>
          <div className="cta-buttons">
            <button className="primary-btn" onClick={() => navigate('/login')}>Login</button>
            <button className="secondary-btn" onClick={() => navigate('/register')}>Create Account</button>
          </div>
          <div className="stats">
            <div className="stat-item">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">$2M+</span>
              <span className="stat-label">Expenses Tracked</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4.8/5</span>
              <span className="stat-label">User Rating</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-container">
            <img src={img} alt="Expense Tracking" />
            <div className="floating-card card-1">
              <FaChartPie className="card-icon" />
              <span>Budget Analysis</span>
            </div>
            <div className="floating-card card-2">
              <FaWallet className="card-icon" />
              <span>Save Money</span>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section" id="features">
        <h2>Why Choose Our Expense Tracker?</h2>
        <p className="section-subtitle">Powerful features to help you manage your finances effectively</p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="testimonial-section" id="testimonials">
        <h2>What Our Users Say</h2>
        <p className="section-subtitle">Join thousands of satisfied users who have transformed their financial habits</p>
        <div className="testimonials-container">
          <div className="testimonial">
            <div className="quote-mark">"</div>
            <p>This app has completely transformed how I manage my finances. I've saved over $300 in the first month just by being aware of my spending patterns!</p>
            <div className="user">
              <div className="avatar">JS</div>
              <div className="user-info">
                <h4>Jane Smith</h4>
                <span>Using since 2022</span>
              </div>
            </div>
          </div>
          
          <div className="testimonial">
            <div className="quote-mark">"</div>
            <p>The visualization tools make it so easy to understand where my money is going. I've been able to cut unnecessary expenses and save for my vacation!</p>
            <div className="user">
              <div className="avatar">MR</div>
              <div className="user-info">
                <h4>Mike Robinson</h4>
                <span>Using since 2021</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="get-started-section">
        <div className="get-started-content">
          <h2>Ready to Start Saving?</h2>
          <p>Join thousands of users who have taken control of their finances</p>
          <button className="primary-btn" onClick={() => navigate('/register')}>Get Started for Free</button>
        </div>
        <div className="decoration-circles">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>

      <footer>
        <div className="footer-content">
          <div className="footer-logo">
            <FaChartPie className="logo-icon" />
            <span>ExpenseTracker</span>
          </div>
          <p>© 2023 ExpenseTracker. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </HomeStyled>
  );
};

const Navbar = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 0;
  position: sticky;
  top: 0;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(5px);
  z-index: 100;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .logo {
    display: flex;
    align-items: center;
    font-size: 1.5rem;
    font-weight: 700;
    color: #3182ce;
    
    .logo-icon {
      font-size: 1.8rem;
      margin-right: 0.5rem;
    }
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2rem;

    a {
      color: #4a5568;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;

      &:hover {
        color: #3182ce;
      }
    }

    .login-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1.2rem;
      background-color: #ebf8ff;
      color: #3182ce;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background-color: #bee3f8;
      }
    }
  }

  @media (max-width: 768px) {
    .nav-links {
      gap: 1rem;
      
      a {
        display: none;
      }
    }
  }
`;

const HomeStyled = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  font-family: 'Poppins', sans-serif;
  color: #2d3748;
  
  .hero-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 3rem 0 5rem;
    
    @media (max-width: 768px) {
      flex-direction: column;
      text-align: center;
    }
    
    .content {
      flex: 1;
      
      .badge {
        display: inline-block;
        background-color: #ebf8ff;
        color: #3182ce;
        font-weight: 600;
        font-size: 0.875rem;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        margin-bottom: 1.5rem;
      }
      
      h1 {
        font-size: 3.5rem;
        font-weight: 800;
        color: #2d3748;
        margin-bottom: 1.5rem;
        line-height: 1.2;
        background: linear-gradient(to right, #3182ce, #63b3ed);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      
      p {
        font-size: 1.2rem;
        color: #4a5568;
        margin-bottom: 2.5rem;
        line-height: 1.6;
      }

      .stats {
        display: flex;
        gap: 2rem;
        margin-top: 3rem;

        @media (max-width: 768px) {
          justify-content: center;
        }

        .stat-item {
          display: flex;
          flex-direction: column;

          .stat-number {
            font-size: 1.8rem;
            font-weight: 700;
            color: #3182ce;
          }

          .stat-label {
            font-size: 0.9rem;
            color: #718096;
          }
        }
      }
    }
    
    .hero-image {
      flex: 1;
      display: flex;
      justify-content: center;
      position: relative;
      
      .image-container {
        position: relative;
        
        img {
          max-width: 100%;
          height: auto;
          filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.1));
        }

        .floating-card {
          position: absolute;
          background-color: white;
          padding: 0.8rem 1rem;
          border-radius: 10px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          animation: float 3s ease-in-out infinite;

          .card-icon {
            color: #3182ce;
          }
        }

        .card-1 {
          top: 20%;
          left: -10%;
          animation-delay: 0s;
        }

        .card-2 {
          bottom: 20%;
          right: -10%;
          animation-delay: 1.5s;
        }

        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
      }
    }
  }
  
  .cta-buttons {
    display: flex;
    gap: 1rem;
    
    @media (max-width: 768px) {
      justify-content: center;
    }
  }
  
  .primary-btn {
    padding: 0.8rem 2rem;
    font-size: 1rem;
    font-weight: 600;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    background-color: #3182ce;
    color: white;
    transition: all 0.3s ease;
    
    &:hover {
      background-color: #2c5282;
      transform: translateY(-2px);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
  }
  
  .secondary-btn {
    padding: 0.8rem 2rem;
    font-size: 1rem;
    font-weight: 600;
    border: 2px solid #3182ce;
    border-radius: 8px;
    cursor: pointer;
    background-color: transparent;
    color: #3182ce;
    transition: all 0.3s ease;
    
    &:hover {
      background-color: #ebf8ff;
      transform: translateY(-2px);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
  }
  
  .section-subtitle {
    font-size: 1.1rem;
    color: #718096;
    max-width: 600px;
    margin: 0 auto 3rem;
  }

  .features-section {
    margin: 7rem 0;
    text-align: center;
    
    h2 {
      font-size: 2.5rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 1rem;
    }
    
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      
      .feature-card {
        background-color: white;
        padding: 2.5rem 2rem;
        border-radius: 16px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
        transition: all 0.3s ease;
        border: 1px solid #e2e8f0;
        
        &:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
          border-color: #bee3f8;
        }
        
        .icon {
          font-size: 3rem;
          color: #3182ce;
          margin-bottom: 1.5rem;
          background-color: #ebf8ff;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          margin: 0 auto 1.5rem;
        }
        
        h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 1rem;
        }
        
        p {
          color: #718096;
          line-height: 1.6;
        }
      }
    }
  }
  
  .testimonial-section {
    margin: 7rem 0;
    text-align: center;
    
    h2 {
      font-size: 2.5rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 1rem;
    }
    
    .testimonials-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }

    .testimonial {
      background-color: white;
      padding: 2.5rem;
      border-radius: 16px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
      text-align: left;
      position: relative;
      border: 1px solid #e2e8f0;
      transition: all 0.3s ease;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        border-color: #bee3f8;
      }

      .quote-mark {
        position: absolute;
        top: 1rem;
        left: 1.5rem;
        font-size: 4rem;
        color: #ebf8ff;
        font-family: Georgia, serif;
        line-height: 1;
      }
      
      p {
        font-size: 1.1rem;
        color: #4a5568;
        line-height: 1.8;
        margin-bottom: 2rem;
        position: relative;
        z-index: 1;
      }
      
      .user {
        display: flex;
        align-items: center;
        
        .avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: #3182ce;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          margin-right: 1rem;
        }
        
        .user-info {
          text-align: left;
          
          h4 {
            font-size: 1.1rem;
            font-weight: 600;
            color: #2d3748;
            margin: 0;
          }
          
          span {
            font-size: 0.9rem;
            color: #718096;
          }
        }
      }
    }
  }
  
  .get-started-section {
    margin: 7rem 0;
    text-align: center;
    background: linear-gradient(135deg, #3182ce, #63b3ed);
    padding: 5rem 2rem;
    border-radius: 20px;
    position: relative;
    overflow: hidden;
    
    .get-started-content {
      position: relative;
      z-index: 2;
    }

    h2 {
      font-size: 2.5rem;
      font-weight: 700;
      color: white;
      margin-bottom: 1rem;
    }
    
    p {
      font-size: 1.2rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 2rem;
    }
    
    .primary-btn {
      background-color: white;
      color: #3182ce;
      padding: 1rem 2.5rem;
      font-size: 1.1rem;
      
      &:hover {
        background-color: #f7fafc;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
      }
    }

    .decoration-circles {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      z-index: 1;

      .circle {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.1);
      }

      .circle-1 {
        width: 300px;
        height: 300px;
        top: -150px;
        left: -150px;
      }

      .circle-2 {
        width: 200px;
        height: 200px;
        bottom: -100px;
        right: 10%;
      }

      .circle-3 {
        width: 150px;
        height: 150px;
        top: 20%;
        right: -75px;
      }
    }
  }

  footer {
    margin-top: 5rem;
    padding: 3rem 0;
    border-top: 1px solid #e2e8f0;

    .footer-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.5rem;

      .footer-logo {
        display: flex;
        align-items: center;
        font-size: 1.5rem;
        font-weight: 700;
        color: #3182ce;
        
        .logo-icon {
          font-size: 1.8rem;
          margin-right: 0.5rem;
        }
      }

      p {
        color: #718096;
      }

      .footer-links {
        display: flex;
        gap: 2rem;

        a {
          color: #4a5568;
          text-decoration: none;
          transition: color 0.3s ease;

          &:hover {
            color: #3182ce;
          }
        }
      }
    }
  }
`;

export default Home;