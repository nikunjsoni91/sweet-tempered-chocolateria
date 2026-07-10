# Sweet Tempered Chocolateria Deployment
## Update Application
```bash
cd ~/apps/sweet-tempered-chocolateria
git pull
docker compose up -d --build
```
## View Running Containers
```bash
docker ps
```
## View Application Logs
```bash
docker logs sweet-tempered-chocolateria
```
## View Nginx Logs
```bash
docker logs platform-nginx
```
## Restart Bakery
```bash
docker restart sweet-tempered-chocolateria
```
## Restart Nginx
```bash
docker restart platform-nginx
```
## Stop Bakery
```bash
docker stop sweet-tempered-chocolateria
```
## Start Bakery
```bash
docker start sweet-tempered-chocolateria
```