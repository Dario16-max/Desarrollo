import { Header } from "./components/layout/header" //este es un componente
import './App.css'
import { Box } from "@mui/material"
import { DrawerCustom } from "./components/layout/drawer"
import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom"; // para manejar navegacion por rutas
import { ProductsPages } from "./pages/products/products.pages";  // esta es una de las paginas principales que se muestrn segun la ruta
import { CategoryPages } from "./pages/category/category.pages";  // pagina
import { UsersPages } from "./pages/users/users.pages";     // pagina
import RegisterPage from "./pages/products/register.pages";   // pagina
import { ToastContainer } from "react-toastify";  // este componente es para mostrar notificaciones
 
function App() {
  const [open, setOpen] = useState(true); // si el manu lateral(drawer) esta abierto es true
  const [width, setWidth] = useState(300); // ancho del menu lateral(drawer)

  const handleDrawerOpen = () => {
    setOpen(!open);
    setWidth(open ? 0 : 300);
  };


  return (
    
    <BrowserRouter>     {/* Envuelve toda la app para que las rutas funcionen navegación sin recargar la página*/}
      <ToastContainer autoClose={3000} position="top-right" theme="dark"/> // {/*Notificacion dura 3000ms, uvicada arriba a la derecha, estilo visual oscuro*/}
      <Box sx={{ display: 'flex' }}> {/* aliena el contenido principal en fila */}
        <Header click={handleDrawerOpen} />
        <DrawerCustom open={open} width={width}/>
        <Box component="main" sx={{ flexGrow: 1, p: 3 , paddingTop: '5em'}}>
          <Routes>
            <Route index element={<ProductsPages />}></Route>
            <Route path="/register" element={<RegisterPage />}></Route>
            <Route path="/category" element={<CategoryPages />}></Route>
            <Route path="/users" element={<UsersPages />}></Route>
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  )
}

export default App
