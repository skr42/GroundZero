import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { FaSearch, FaStar, FaMapMarkerAlt, FaUserTie, FaSpinner } from 'react-icons/fa';

const API_URL = 'http://localhost:8000';

const AppContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  color: #1a1a1a;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const Title = styled.h1`
  color: #2c3e50;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: #7f8c8d;
  font-size: 1.1rem;
`;

const SearchContainer = styled.div`
  display: flex;
  max-width: 600px;
  margin: 0 auto 3rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 1rem 1.5rem;
  border: none;
  font-size: 1rem;
  outline: none;
  border: 1px solid #ddd;
  border-right: none;
  border-radius: 8px 0 0 8px;
  
  }
`;

const SearchButton = styled.button`
  background-color: #333;
  color: white;
  border: none;
  padding: 0 2rem;
  font-weight: 600;
  cursor: pointer;
{{ ... }}
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #0d0d0d;
  }
  
  &:disabled {
    background-color: #999999;
    cursor: not-allowed;
  }
`;

const LoadingSpinner = styled(FaSpinner)`
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const ExpertsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ExpertCard = styled.div`
  background: #f5f5f5;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const ExpertHeader = styled.div`
  background: linear-gradient(135deg, #3498db, #2c3e50);
  color: white;
  padding: 1.5rem;
  text-align: center;
`;

const ExpertName = styled.h2`
  margin: 0;
  font-size: 1.4rem;
`;

const ExpertCategory = styled.span`
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  margin-top: 0.5rem;
`;

const ExpertBody = styled.div`
  padding: 1.5rem;
`;

const ExpertBio = styled.p`
  color: #555;
  margin-bottom: 1rem;
  line-height: 1.5;
`;

const ExpertInsight = styled.div`
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  margin: 1rem 0;
  font-style: italic;
  color: #2c3e50;
  border-left: 3px solid #3498db;
`;

const ExpertFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1.5rem 1.5rem;
  color: #7f8c8d;
  font-size: 0.9rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #f39c12;
  font-weight: bold;
`;

const Location = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;

const ErrorMessage = styled.div`
  background: #ffebee;
  color: #c0392b;
  padding: 1rem;
  border-radius: 6px;
  margin: 1rem 0;
  text-align: center;
`;

const NoResults = styled.div`
  text-align: center;
  color: #7f8c8d;
  padding: 2rem;
  grid-column: 1 / -1;
`;



function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post(
        `${API_URL}/experts`,
        { topic: searchTerm },
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        }
      );
      setExperts(response.data.experts);
      setHasSearched(true);
    } catch (err) {
      console.error('Error fetching experts:', err);
      setError('Failed to fetch experts. ' + (err.response?.data?.detail || 'Please try again later.'));
      setExperts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <AppContainer>
      <Header>
        <Title>Expert Discovery Platform</Title>
        <Subtitle>Find the perfect expert for your needs</Subtitle>
      </Header>
      
      <SearchContainer>
        <SearchInput
          type="text"
          placeholder="Enter a topic (e.g., Career Coach, fitness, yoga)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        <SearchButton onClick={handleSearch} disabled={loading || !searchTerm.trim()}>
          {loading ? <LoadingSpinner /> : <FaSearch />}
          {loading ? 'Searching...' : 'Find Experts'}
        </SearchButton>
      </SearchContainer>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {hasSearched && !loading && experts.length === 0 && (
        <NoResults>
          <h3>No experts found for "{searchTerm}"</h3>
          <p>Try a different search term or check back later for more experts.</p>
        </NoResults>
      )}

      <ExpertsContainer>
        {experts.map((expert) => (
          <ExpertCard key={expert.id}>
            <ExpertHeader>
              <ExpertName>{expert.name}</ExpertName>
              <ExpertCategory>
                <FaUserTie /> {expert.category}
              </ExpertCategory>
            </ExpertHeader>
            <ExpertBody>
              <ExpertBio>{expert.bio}</ExpertBio>
              {expert.insight && (
                <ExpertInsight>
                  <strong>AI Insight:</strong> {expert.insight}
                </ExpertInsight>
              )}
            </ExpertBody>
            <ExpertFooter>
              <Rating>
                <FaStar /> {expert.rating}
              </Rating>
              <Location>
                <FaMapMarkerAlt /> {expert.location}
              </Location>
            </ExpertFooter>
          </ExpertCard>
        ))}
      </ExpertsContainer>
    </AppContainer>
  );
}

export default App;
