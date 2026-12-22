FROM node:24
LABEL author="Saad Imran"
LABEL student_id="SE-241078"
WORKDIR /app
COPY app.js .
EXPOSE 3000
CMD ["node", "app.js"]