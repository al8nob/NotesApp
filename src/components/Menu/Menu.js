import React, { useEffect, useRef, useState } from 'react'
import "./Menu.css"
import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import { Ripple } from 'primereact/ripple';
import { Badge } from 'primereact/badge';
import { StyleClass } from 'primereact/styleclass';
import MenuHeader from './MenuHeader';
import { NavLink, useNavigate } from 'react-router-dom';
import { Container, Navbar, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { setVisible } from '../../features/sidebar/sidebarSlice';
import { selectNotesNumByCategory } from '../../features/notesSelectors';
import { Menu as UserMenu } from 'primereact/menu';
import { logout } from "../../features/auth/authSlice"
import { deleteAccount } from '../../features/auth/authThunk';
import { msgAlertError } from '../../Middleware';

const Menu = () => {
  const [isMobile, setIsMobile] = useState(false);
  const { user, deleteAccountStatus } = useSelector(state => state.auth)
  const { isOnline } = useSelector(state => state.network)
  const { visible } = useSelector(state => state.sidebar)
  const notesNumByCat = useSelector(selectNotesNumByCategory)
  const btnRef1 = useRef(null);
  const profileMenu = useRef(null)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    if (!isOnline) {
      msgAlertError("Network Error, Check your connection")
    } else {
      dispatch(logout())
      dispatch(setVisible())
      navigate("/login")
    }
  }

  const handleDeleteAccount = (id) => {
    if (!isOnline) {
      msgAlertError("Network Error, Check your connection")
    } else {
      dispatch(deleteAccount(id))
      navigate("/")
    }
  }


  const userSettings = [
    {
      label: 'Logout',
      template: (item) => (
        <div className='p-menuitem-content'>
          <div onClick={handleLogout} className="flex align-items-center p-menuitem-link">
            <span className={item.icon} />
            <span className="mx-2">{item.label}</span>
          </div>
        </div>
      ),
      icon: 'pi pi-sign-out'
    },
    {
      label: 'Delete Account',
      template: (item) => (
        <div className='p-menuitem-content'>
          {deleteAccountStatus === "loading" ? (
            <div className="flex align-items-center justify-content-center p-menuitem-link">
              <span className="mx-2">
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                />
              </span>
            </div>
          ) : (
            <div onClick={() => {
              handleDeleteAccount(user.id)
            }} className="flex align-items-center p-menuitem-link text-danger">
              <span className={item.icon} />
              <span className="mx-2">{item.label}</span>
            </div>
          )}
        </div>
      ),
      icon: 'pi pi-trash'
    }
  ];

  const menuItems = [
    {
      id: 0,
      menuName: "General",
      icon: "pi pi-objects-column mr-2",
    },
    {
      id: 1,
      menuName: "Life",
      icon: "pi pi-slack mr-2"
    },
    {
      id: 2,
      menuName: "Business",
      icon: "pi pi-chart-line mr-2"
    },
    {
      id: 3,
      menuName: "Personal",
      icon: "pi pi-shop mr-2"
    },
  ]

  // toggling settings menu button 
  const customIcons = (

    <>
      <UserMenu model={userSettings} popup ref={profileMenu} id="popup_menu_right" popupAlignment="right" />
      <Button onClick={(e) => {
        profileMenu.current.toggle(e)
      }
      } className="p-sidebar-icon p-link mr-2">
        <i className="pi pi-ellipsis-v p-sidebar-ellipsis" />
      </Button>
    </>
  )

  const navLinkStyles = ({ isActive }) => {
    return {
      backgroundColor: isActive && 'var(--primary-700)',
      borderRadius: "6px"
    };
  };


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  return (
    <>
      <Sidebar
        header={<MenuHeader />}
        icons={customIcons}
        visible={visible}
        modal={isMobile ? true : false}
        position="left"
        dismissable={isMobile ? true : false}
        onHide={() => dispatch(setVisible())}
      >

        <div className="overflow-y-auto">
          <StyleClass
            nodeRef={btnRef1}
            selector="@next"
            enterFromClassName="hidden"
            enterActiveClassName="slidedown"
            leaveToClassName="hidden"
            leaveActiveClassName="slideup"
          >
            <div ref={btnRef1} className="p-ripple p-custom flex align-items-center justify-content-between  cursor-pointer">
              <span className="font-medium">CATEGORIES</span>
              <i className="pi pi-chevron-down"></i>
              <Ripple />
            </div>
          </StyleClass>

          <ul className="sidebarNavList list-none p-0 m-0 overflow-hidden">

            {menuItems.map((item) => {
              return (
                <NavLink
                  key={item.id}
                  to={item.menuName !== "General" ? `/${item.menuName.toLowerCase()}` : "/"}
                  style={navLinkStyles}
                  className="navigationLink bg-sc-nav-link nav-link">

                  <li onClick={() => dispatch(setVisible())} className="listItem p-ripple flex align-items-center cursor-pointer   text-700 surface-hover-400 transition-duration-150 transition-colors w-full justify-content-between">

                    <Ripple />

                    <div>

                      <i className={item.icon}></i>
                      <span className="font-normal">{item.menuName}</span>

                    </div>

                    <Badge value={notesNumByCat[item.menuName.toLowerCase()]} severity="danger"></Badge>

                  </li>
                </NavLink>
              )
            })}

          </ul>

        </div>
        <div>
          <li onClick={() => dispatch(setVisible())} className="listItem p-ripple flex align-items-center cursor-pointer   text-700 surface-hover-400 transition-duration-150 transition-colors w-full justify-content-between">
            <div>
              <i className="pi pi-align-left mr-2"></i>
              <span className="font-normal">Notes App</span>
            </div>
            <i style={{ fontSize: '1.3rem' }} className="pi pi-angle-left" ></i>
            <Ripple />
          </li>
        </div>
      </Sidebar>

      <div className="navContainer">
        <Navbar
          collapseOnSelect
          expand="lg"
          className="bg-body-tertiary navbarCustomBg"
        >
          <Container>
            <div className={visible ? "navbarContainer open" : "navbarContainer close"}>

              <Button style={{ color: "#333" }} className="p-button" icon="pi pi-bars" onClick={() => dispatch(setVisible())} text />
            </div>
          </Container>
        </Navbar>
      </div>

    </>
  )
}
export default Menu
