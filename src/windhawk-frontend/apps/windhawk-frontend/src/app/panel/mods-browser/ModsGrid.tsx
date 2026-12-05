import styled from 'styled-components';

const ModsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: 20px;
`;

export default ModsGrid;
