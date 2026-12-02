**Question: Why do you need withCredentials: true ? What happens if you remove it?**

**Answer:**
You need "withCredentials: true" so axios includes cookies, like the session cookie set by express-openid-connect. This is required when you want to do cross-origin requests between frontend and backend. Backend uses the cookie to identify the user thats logged in.