import { useState } from 'react';
import axios from 'axios';

const BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3000';



function App() {
  const [prompt, setPrompt] = useState('');
  const [emailContent, setEmailContent] = useState('');
  const [subject, setSubject] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [emailList, setEmailList] = useState([]);
  const [isInvalidEmail, setIsInvalidEmail] = useState(false);


  const handleEmailKeyDown = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && emailInput.trim() !== '') {
      e.preventDefault();
      const trimmed = emailInput.trim().replace(/,$/, '');

      if (isValidEmail(trimmed) && !emailList.includes(trimmed)) {
        setEmailList([...emailList, trimmed]);
        setEmailInput('');
        setIsInvalidEmail(false);
      } else {
        setIsInvalidEmail(true);
      }
    } else if (e.key === 'Backspace' && emailInput === '') {
      e.preventDefault();
      const lastEmail = emailList[emailList.length - 1];
      if (lastEmail) {
        setEmailList(emailList.slice(0, -1));
        setEmailInput(lastEmail);
        setIsInvalidEmail(false);
      }
    }
  };


  const handleEmailBlur = () => {
    const trimmed = emailInput.trim().replace(/,$/, '');

    if (trimmed !== '') {
      if (isValidEmail(trimmed) && !emailList.includes(trimmed)) {
        setEmailList([...emailList, trimmed]);
        setEmailInput('');
        setIsInvalidEmail(false);
      } else {
        setIsInvalidEmail(true);
      }
    }
  };


  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };



  const removeEmail = (email) => {
    setEmailList(emailList.filter(e => e !== email));
  };



  const generateEmail = async () => {
    setLoading(true);
    setSent(false);
    try {
      const res = await axios.post(`${BASE_URL}/generate-email`, { prompt });
      console.log(res.data.body);
      console.log(res.data.subject);
      setSubject(res.data.subject);
      setEmailContent(res.data.body);
    } catch (err) {
      alert('Error generating email');
    }
    setLoading(false);
  };

  const sendEmail = async () => {
    setLoading(true);
    try {
      await axios.post(`${BASE_URL}/send-email`, {
        to: emailList,
        subject,
        body: emailContent,
      });
      setSent(true);
    } catch (err) {
      alert('Error sending email');
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        width: '100vw', // full width
        backgroundColor: '#0f172a',
        fontFamily: 'sans-serif',
        color: '#f8fafc',
        padding: '1rem',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          background: '#1e293b',
          padding: '2rem',
          borderRadius: '1rem',
          boxShadow: '0 0 20px rgba(0,0,0,0.3)',
          width: '100%',
          maxWidth: '900px', // centers it on big screens
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#f1f5f9' }}>
          📧 AI Email Generator
        </h2>

        <label>Recipients</label>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem',
            marginBottom: '1rem',
            border: '1px solid #334155',
            borderRadius: '0.5rem',
            backgroundColor: '#0f172a',
            minHeight: '3.5rem',
          }}
        >
          {emailList.map((email, index) => (
            <div
              key={index}
              style={{
                background: '#334155',
                padding: '0.3rem 0.75rem',
                borderRadius: '999px',
                display: 'flex',
                alignItems: 'center',
                color: '#f8fafc',
              }}
            >
              {email}
              <span
                onClick={() => removeEmail(email)}
                style={{
                  marginLeft: '0.5rem',
                  cursor: 'pointer',
                  color: '#f87171',
                  fontWeight: 'bold',
                }}
              >
                ×
              </span>
            </div>
          ))}
          <input
            type="text"
            value={emailInput}
            onChange={(e) => {
              setEmailInput(e.target.value);
              setIsInvalidEmail(false);
            }}
            onKeyDown={handleEmailKeyDown}
            onBlur={handleEmailBlur}
            placeholder="Enter recipient emails"
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '0.5rem',
              border: isInvalidEmail ? '1px solid #dc2626' : '1px solid #334155',
              backgroundColor: '#0f172a',
              color: '#f8fafc',
              boxSizing: 'border-box',
              marginBottom: '1rem',
            }}
          />
        </div>
        {isInvalidEmail && (
          <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '-0.75rem' }}>
            Please enter a valid email.
          </p>
        )}



        <label>Email Prompt</label>
        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '1rem',
            borderRadius: '0.5rem',
            border: '1px solid #334155',
            backgroundColor: '#0f172a',
            color: '#f8fafc',
          }}
        />

        <button
          onClick={generateEmail}
          disabled={loading}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: '0.5rem',
            border: 'none',
            backgroundColor: '#4f46e5',
            color: 'white',
            cursor: 'pointer',
            marginBottom: '1.5rem',
          }}
        >
          {(!emailContent && loading) ? 'Generating...' : 'Generate Email'}
        </button>

        {emailContent && (
          <>
            <label>Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                marginBottom: '1rem',
                borderRadius: '0.5rem',
                border: '1px solid #334155',
                backgroundColor: '#0f172a',
                color: '#f8fafc',
              }}
            />

            <label>Email Content</label>
            <textarea
              rows={10}
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                marginBottom: '1rem',
                borderRadius: '0.5rem',
                border: '1px solid #334155',
                backgroundColor: '#0f172a',
                color: '#f8fafc',
              }}
            />

            <button
              onClick={sendEmail}
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                border: 'none',
                backgroundColor: '#16a34a',
                color: 'white',
                cursor: 'pointer',
                marginBottom: '1rem',
              }}
            >
              {loading ? 'Sending...' : 'Send Email'}
            </button>
          </>
        )}

        {sent && (
          <p style={{ color: '#22c55e', textAlign: 'center' }}>
            ✅ Email sent successfully!
          </p>
        )}
      </div>
    </div>
  );


}

export default App;
