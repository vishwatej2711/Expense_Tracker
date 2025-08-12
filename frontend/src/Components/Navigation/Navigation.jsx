import React, { useState } from 'react'
import styled from 'styled-components'
import avatar from '../../img/avatar.png'
import { signout } from '../../utils/Icons'
import { menuItems } from '../../utils/menuItems'
import { useNavigate } from 'react-router-dom';


function Navigation({active, setActive}) {

    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

   const handleSignOut = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  navigate('/login');
};


    return (
        <NavStyled>
            <div className="user-con">
                <img src={avatar} alt="" />
                <div className="text">
                    <h2>{user?.username || "Guest"}</h2>

                    <p>Your Money</p>
                </div>
            </div>
            <ul className="menu-items">
                {menuItems.map((item) => {
                    return <li
                        key={item.id}
                        onClick={() => setActive(item.id)}
                        className={active === item.id ? 'active': ''}
                    >
                        {item.icon}
                        <span>{item.title}</span>
                    </li>
                })}
            </ul>
            <div className="bottom-nav">
               <li onClick={handleSignOut}>
             {signout} Sign Out
               </li>
              </div>

        </NavStyled>
    )
}

const NavStyled = styled.nav`
    padding: 2rem 1.5rem;
    width: 300px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(10px);
    border-radius: 24px;
    border: 1px solid #E2E8F0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .user-con {
        display: flex;
        align-items: center;
        gap: 1rem;

        img {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            border: 2px solid #E2E8F0;
            object-fit: cover;
        }

        h2 {
            font-size: 1.4rem;
            color: #1E293B;
        }

        p {
            color: #64748B;
            font-size: 0.9rem;
        }
    }

    .menu-items {
        margin-top: 2rem;
        li {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 0.8rem 1rem;
            border-radius: 12px;
            color: #334155;
            cursor: pointer;
            transition: background 0.3s ease;

            &:hover {
                background: #E0F2FE;
                color: #0284C7;
            }

            span {
                font-size: 1rem;
            }
        }
    }

    .bottom-nav {
        li {
            padding: 0.8rem 1rem;
            color: #DC2626;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.6rem;
            border-radius: 12px;
            cursor: pointer;
            transition: background 0.3s ease;

            &:hover {
                background: #FEE2E2;
            }
        }
    }

    .active {
        background: #38BDF8;
        color: white !important;

        &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            height: 100%;
            width: 4px;
            background: #0EA5E9;
            border-radius: 0 4px 4px 0;
        }
    }
`;

export default Navigation