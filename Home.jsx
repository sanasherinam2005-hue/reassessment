import {
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Typography,
    Button,
    Grid,
  } from "@mui/material";
  import axios from "axios";
  import React, { useEffect, useState } from "react";
  
  const Home = () => {
    const [blogs, setBlogs] = useState([]);
  
    useEffect(() => {
      axios
        .get("http://localhost:3001/")
        .then((res) => {
          setBlogs(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    }, []);
  
    return (
      <Grid container spacing={3} sx={{ marginTop: 2 }}>
        {blogs.map((blog, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ maxWidth: 345 }}>
              <CardMedia
                component="img"
                height="180"
                image={blog.img_url}
                alt={blog.title}
              />
              <CardContent>
                <Typography gutterBottom variant="h5">
                  {blog.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {blog.content}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="secondary">
                  Delete
                </Button>
                <Button size="small" color="secondary">
                  Edit
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  };
  
  export default Home;
  