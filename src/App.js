import './styles/globals.css'
import { ThemeProvider } from 'styled-components';
import theme from './styles/Theme';
import { GlobalStyle } from './styles/Theme';
import Main from './Main'
import {useState} from 'react'
import { store } from './Redux/store';
import {Provider} from 'react-redux'
function App() {
  let themefromlocal = window.localStorage.getItem('theme');
 
 const [taggleTheme,setTaggleTheme]= useState(JSON.parse(themefromlocal))
  return (
    <Provider store={store}>
        <ThemeProvider theme={taggleTheme ? theme.light :theme.dark}>
            <GlobalStyle />
            <Main taggleTheme={taggleTheme} setTaggleTheme={setTaggleTheme} />
        </ThemeProvider>
    </Provider>
  );
}

export default App;
