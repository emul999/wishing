# 🐳 Use lightweight nginx
FROM nginx:alpine

# 📂 Set working directory
WORKDIR /usr/share/nginx/html

# 🧹 Remove default nginx files
RUN rm -rf ./*

# 📦 Copy only required files
COPY index.html .
COPY style.css .
COPY script.js .

# 🌐 Expose port
EXPOSE 80

# 🚀 Start nginx
CMD ["nginx", "-g", "daemon off;"]