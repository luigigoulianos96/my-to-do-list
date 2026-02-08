import styled from "styled-components";

export const AppWrapper = styled.div`
  min-height: 100vh;
  background: #0f172a;
  padding: 24px 16px 48px;
  font-family: "Helvetica Neue", Arial, sans-serif;
  color: #e5e7eb;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
`;

export const TaskApp = styled.div`
  max-width: 560px;
  width: 100%;
  margin: 0 auto 16px;
  background: #111827;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #1f2937;
  box-shadow: 0 6px 16px rgba(2, 6, 23, 0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
`;

export const Title = styled.h1`
  margin: 0 0 10px;
  font-size: 1.35rem;
  font-weight: 700;
`;

export const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
`;

export const Input = styled.input`
  width: min(520px, 100%);
  padding: 10px 12px;
  border: 1px solid #374151;
  border-radius: 8px;
  background: #0f172a;
  color: #e5e7eb;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  box-sizing: border-box;

  &::placeholder {
    color: #9ca3af;
  }

  &:hover {
    border-color: #4b5563;
  }

  &:focus {
    outline: none;
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
  }
`;

export const Button = styled.button`
  padding: 9px 12px;
  border: none;
  border-radius: 8px;
  background: ${({ variant }) => (variant === "ghost" ? "transparent" : "#ef4444")};
  color: ${({ variant }) => (variant === "ghost" ? "#9ca3af" : "#ffffff")};
  cursor: pointer;
  border: ${({ variant }) => (variant === "ghost" ? "1px solid #374151" : "none")};
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({ variant }) => (variant === "ghost" ? "#1f2937" : "#dc2626")};
  }
`;

export const TaskList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  justify-items: center;
`;

export const TaskCard = styled.li`
  border: 1px solid #374151;
  padding: 12px;
  border-radius: 8px;
  margin: 0 auto;
  width: min(520px, 100%);
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  background: #111827;
  box-shadow: 0 2px 8px rgba(2, 6, 23, 0.35);
  box-sizing: border-box;
  word-break: break-word;
`;

export const TaskTitle = styled.span`
  text-decoration: ${({ completed }) => (completed ? "line-through" : "none")};
`;
