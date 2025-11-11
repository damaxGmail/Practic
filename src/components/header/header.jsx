import { Logo, ControlPanel } from './components'
import styled from 'styled-components';

const Description = styled.div`
    font-style: italic;
`;

const HeaderContainer = ({ className }) => (
    <header className={className}>
        <Logo />
        <Description>
            Веб-технологии<br />
            Написания кода<br />
            Разбор ошибок<br />
        </Description>
        <ControlPanel />
    </header>
);

export const Header = styled(HeaderContainer)`
      display:flex;
      justify-content:space-between;
      position : fixed;
      width: 1000px;
      height:120px;
      padding: 20px,40px;
      box-shadow: 0px -2px 17px #000;
      background-color : #fff;
`;