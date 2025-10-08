import styled, { keyframes } from "styled-components";

export const PageContainer = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
`;

export const Card = styled.div`
  border: 1px solid #b7c4cf;
  border-radius: 8px;
  background-color: white;
  padding: 40px;
  width: 100%;
  max-width: 460px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
`;

export const Title = styled.h2`
  margin-bottom: 20px;
  color: #2e3a59;
`;

export const FormGroup = styled.div`
  margin-bottom: 15px;
  text-align: left;
`;

export const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: 6px;
  color: #2e3a59;
`;

export const Input = styled.input`
  padding: 8px;
  width: 100%;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

export const Button = styled.button`
  background: #356859;
  color: white;
  padding: 8px 20px;
  border: none;
  font-weight: bold;
  border-radius: 4px;
  margin-top: 10px;
  cursor: pointer;
  width: 75px;

  &:hover {
    background: #254d42;
  }
`;

export const ErrorText = styled.p`
  color: #b00020;
  font-size: 14px;
  margin-top: 4px;
`;

export const Fieldset = styled.fieldset`
  border: 0;
  padding: 0;
`;

type AlertMessageProps = {
  $variant?: 'info' | 'error';
  $visible?: boolean;
}

export const AlertMessage = styled.p<AlertMessageProps>`
  margin-top: 16px;
  font-size: 14px;
  color: ${({ $variant }) =>
    $variant === 'error' ? '#b00020' : '#2e3a59'};
  background-color: ${({ $variant }) =>
    $variant === 'error' ? '#fdecea' : '#f1f3f5'};
  border: 1px solid
    ${({ $variant }) => ($variant === 'error' ? '#f5c6cb' : '#cdd1d6')};
  padding: 12px 16px;
  border-radius: 4px;
  max-width: 460px;
  text-align: left;
  min-height: 42px;
  visibility: ${({ $visible }) => ($visible ? 'visible' : 'hidden')};
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const Spinner = styled.div`
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid #fff;
  border-top: 2px solid #007bff;
  border-radius: 50%;
  margin-right: 8px;
  animation: ${spin} 1s linear infinite;
  vertical-align: middle;
`;
