// import React from "react";
// import { Box, Typography, Card, CardContent, Grid } from "@mui/material";
// import PhoneIcon from "@mui/icons-material/Phone";
// import EmailIcon from "@mui/icons-material/Email";
// import SupportAgentIcon from "@mui/icons-material/SupportAgent";

// const Contact = () => {
//   const contactItems = [
//     {
//       title: "Phone",
//       value: "+91 9087414708",
//       icon: <PhoneIcon fontSize="large" />,
//     },
//     {
//       title: "Email",
//       value: "roshiniroshini284@gmail.com",
//       icon: <EmailIcon fontSize="large" />,
//     },
//     {
//       title: "Support",
//       value: "We’re here to help you 24/7.",
//       icon: <SupportAgentIcon fontSize="large" />,
//     },
//   ];

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundImage: "url('/images/Home.jpg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         p: 4,
//         pt: 10, // avoid navbar overlap
//       }}
//     >
//       <Grid container spacing={3} justifyContent="center">
//         {contactItems.map((item, index) => (
//           <Grid item xs={12} sm={6} md={4} key={index}>
//             <Card
//               sx={{
//                 bgcolor: "rgba(0,0,0,0.5)",
//                 color: "white",
//                 borderRadius: 3,
//                 textAlign: "center",
//                 p: 3,
//                 boxShadow: 6,
//                 transition: "0.3s",
//                 "&:hover": {
//                   transform: "translateY(-5px)",
//                   boxShadow: 12,
//                 },
//               }}
//             >
//               <CardContent>
//                 <Box sx={{ mb: 2 }}>{item.icon}</Box>
//                 <Typography variant="h6" fontWeight="bold" gutterBottom>
//                   {item.title}
//                 </Typography>
//                 <Typography variant="body1">{item.value}</Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default Contact;
import React from "react";
import { Box, Typography, Card, CardContent, Grid, Link as MuiLink } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const Contact = () => {
  const contactItems = [
    {
      title: "Phone",
      value: "+91 9087414708",
      icon: <PhoneIcon fontSize="large" />,
    },
    {
      title: "Email",
      value: "roshiniroshini284@gmail.com",
      icon: <EmailIcon fontSize="large" />,
      link: "mailto:roshiniroshini284@gmail.com", // clicking will open email compose
    },
    {
      title: "Support",
      value: "We’re here to help you 24/7.",
      icon: <SupportAgentIcon fontSize="large" />,
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: "url('/images/Home.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 4,
        pt: 10,
      }}
    >
      <Grid container spacing={3} justifyContent="center">
        {contactItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            {item.link ? (
              // Wrap card in a clickable link if it has a link
              <MuiLink href={item.link} underline="none" target="_blank">
                <Card
                  sx={{
                    bgcolor: "rgba(0,0,0,0.4)",
                    color: "white",
                    borderRadius: 3,
                    textAlign: "center",
                    p: 3,
                    boxShadow: 6,
                    cursor: "pointer",
                    "&:hover": { transform: "translateY(-5px)", boxShadow: 12 },
                  }}
                >
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{item.icon}</Box>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {item.title}
                    </Typography>
                    <Typography variant="body1">{item.value}</Typography>
                  </CardContent>
                </Card>
              </MuiLink>
            ) : (
              <Card
                sx={{
                  bgcolor: "rgba(0,0,0,0.4)",
                  color: "white",
                  borderRadius: 3,
                  textAlign: "center",
                  p: 3,
                  boxShadow: 6,
                  "&:hover": { transform: "translateY(-5px)", boxShadow: 12 },
                }}
              >
                <CardContent>
                  <Box sx={{ mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body1">{item.value}</Typography>
                </CardContent>
              </Card>
            )}
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Contact;

