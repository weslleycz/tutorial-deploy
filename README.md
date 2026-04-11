# tutorial-deploy
yarn

nano .env

yarn migration:run

yarn build

pm2 start dist/main.js --name backend-tutorial

/etc/nginx/sites-available

nano backend-tutorial

```
server {
    listen 80;
    
    # Substitua pelo domínio
    server_name seu-dominio.com;

    location / {
        # Porta onde a aplicação estará rodando
        proxy_pass http://187.77.224.47:3000; 
        
        # Headers essenciais para o Node.js entender a requisição
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Cache bypass para garantir que o conteúdo não fique "preso"
        proxy_cache_bypass $http_upgrade;
    }
}
```

ln -s /etc/nginx/sites-available/backend-tutorial /etc/nginx/sites-enabled/

nginx -t

systemctl restart nginx

certbot --nginx



yarn

nano .env

yarn build

pwd

/etc/nginx/sites-available

nano frontend-tutorial

```
server {
    listen 80;

    server_name seu-dominio.com www.seu-dominio.com;

    root /root/projetos/tutorial-deploy/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;

        add_header Cache-Control "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0";
        add_header Pragma "no-cache";
        add_header Expires 0;
    }

    location /assets/ {
        alias /root/projetos/tutorial-deploy/frontend/dist/assets/;
        access_log off;
        expires max;
    }
}
```

ln -s /etc/nginx/sites-available/frontend-tutorial /etc/nginx/sites-enabled/

nginx -t

systemctl restart nginx

certbot --nginx
