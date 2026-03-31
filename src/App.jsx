

import Home from './Components/Home/index.jsx'
// import BookList from './Components/BookList/index.jsx'
// import BookDetails from './Components/BookDetails/index.jsx'
// import Cart from './Components/Cart/index.jsx'
// import CheckOut from './Components/CheckOut/index.jsx'
// import NotFound from './Components/NotFound/index.jsx'

import { BrowserRouter, Routes , Route} from 'react-router'

const App =() =>{

  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      {/* <Route path='/books' element={<BookList/>}/>
      <Route path='/books/:id' element={<BookDetails/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/checkout' element={<CheckOut/>}/>
       <Route path='*' element={<NotFound/>}/> */}
    </Routes>
    </BrowserRouter>
  )
}

export default App
