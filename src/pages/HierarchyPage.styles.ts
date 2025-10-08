import styled, { keyframes } from "styled-components";

export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  border: 1px solid #b7c4cf;
  border-radius: 8px;
  background-color: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  max-width: 800px;
  margin: 60px auto;
  padding: 32px 16px;
  font-family: sans-serif;
`;

export const TopBar = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  align-items: center;
  margin-bottom: 32px;
`;

export const UserInfo = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: #556570ff;
`;

export const LogoutButton = styled.button`
  background: none;
  border: 1px solid #356859;
  border-radius: 4px;
  font-weight: bold;
  color: #356859;
  padding: 5px;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background: #dde8e5ff;
  }
`;

export const PageTitle = styled.h1`
  width: 100%;
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #333;
  padding-left: 15px;
`;

export const TreeContainer = styled.div`
  width: 100%;
  padding-left: 16px;
`;

export const UserNode = styled.div`
  margin-bottom: 12px;
`;

export const ToggleIcon = styled.span`
  display: inline-block;
  width: 20px;
  font-weight: bold;
  cursor: pointer;
  user-select: none;
`;

export const UserBadge = styled.div`
  width: 32px;
  height: 32px;
  background: #eee;
  border-radius: 50%;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 2px solid #e70c76ff;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
`;

export const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 14px;

  small {
    color: #888;
    font-size: 12px;
  }
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const SpinnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #555;
  font-size: 14px;
`;

export const Spinner = styled.div`
  display: inline-block;
  width: 32px;
  height: 32px;
  border: 3px solid #ccc;
  border-top: 3px solid #007bff;
  border-radius: 50%;
  margin-bottom: 10px;
  animation: ${spin} 1s linear infinite;
`;
