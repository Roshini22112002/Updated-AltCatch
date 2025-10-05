import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Box,
  Button,
  Badge,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import LogoutIcon from "@mui/icons-material/Logout";
import { NavLink, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const UserNavbar = ({ setIsAuthenticated }) => {
  const [open, setOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const navigate = useNavigate();

  const fetchSavedCount = () => {
    const savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    setSavedCount(savedItems.length);
  };

  useEffect(() => {
    fetchSavedCount();
    // Listen to storage changes to update badge dynamically
    window.addEventListener("storage", fetchSavedCount);
    return () => window.removeEventListener("storage", fetchSavedCount);
  }, []);

  const role = localStorage.getItem("role"); // "user" or "admin"

  const navItems = role === "admin"
    ? [
        { name: "Dashboard", path: "/adminhome" },
        { name: "ManageJobs", path: "/adminhome/managejobs" },
        { name: "ManageTraining", path: "/adminhome/managetrainings" },
        { name: "ManageSchemes", path: "/adminhome/manageschemes" },
        { name: "ManageApplications", path: "/adminhome/manageapplications" },
        { name: "ManageTrApplication", path: "/adminhome/managetrainingapplications" }
      ]
    : [
        { name: "Home", path: "/userhome" },
        { name: "Jobs", path: "/jobs" },
        { name: "Training", path: "/training" },
        { name: "Schemes", path: "/schemas" },
        { name: "AboutUs", path: "/aboutcontact" }
      ];

  const toggleDrawer = () => setOpen(!open);
  const closeDrawer = () => setOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsAuthenticated(false);
    navigate("/login");
  };

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    setSavedCount(savedItems.length);
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          height: 70,
          justifyContent: "center",
          backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/Home.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ minHeight: "100%", px: { xs: 2, md: 4 }, display: "flex", justifyContent: "space-between" }}>
          
          {/* Left: Logo + Mobile Menu */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton onClick={toggleDrawer} edge="start" color="inherit" sx={{ mr: 1, display: { xs: "block", md: "none" } }}>
              <MenuIcon />
            </IconButton>
            <Box component="img" src="/images/logo3.png" alt="Logo" sx={{ height: 100, mr: 1, ml: -1 }} />
          </Box>

          {/* Center: Nav Items */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4, alignItems: "center", flexGrow: 1, justifyContent: "center" }}>
            {navItems.map((item) => (
              <Button
                key={item.name}
                component={NavLink}
                to={item.path}
                sx={{ fontWeight: 500, textDecoration: "none", "&:hover": { color: "#90caf9" } }}
                style={({ isActive }) => ({ color: isActive ? "#90caf9" : "white" })}
              >
                {item.name}
              </Button>
            ))}
          </Box>

          {/* Right: Saved + Logout */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2, alignItems: "center" }}>
            <IconButton
              color="inherit"
              onClick={() => navigate("/saved")}
              sx={{ "&:hover": { color: "#90caf9" } }}
            >
              <Badge badgeContent={savedCount} color="error">
                <BookmarkIcon />
              </Badge>
            </IconButton>

            <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout} sx={{ fontWeight: 600, "&:hover": { color: "#90caf9" } }}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={closeDrawer}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth, background: "rgba(0,0,0,0.2)", color: "white" },
        }}
      >
        <Toolbar />
        <Divider sx={{ backgroundColor: "white" }} />
        <List>
          {navItems.map((item) => (
            <ListItem key={item.name} disablePadding>
              <ListItemButton component={NavLink} to={item.path} onClick={closeDrawer} style={({ isActive }) => ({ color: isActive ? "#90caf9" : "white" })}>
                <ListItemText primary={item.name} primaryTypographyProps={{ fontSize: "1.1rem", fontWeight: 500 }} />
              </ListItemButton>
            </ListItem>
          ))}

          <Divider sx={{ backgroundColor: "white", my: 1 }} />

          <ListItem disablePadding>
            <ListItemButton onClick={() => { navigate("/saved"); closeDrawer(); }}>
              <BookmarkIcon sx={{ mr: 1 }} />
              <ListItemText primary={`Saved (${savedCount})`} />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1 }} />
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default UserNavbar;
