#!/bin/bash
export SSHPASS='i.1Y/1n5FsOc5.J1wWG,'

# Create directory on server first
ssh -o StrictHostKeyChecking=no root@31.97.46.103 "mkdir -p /var/www/html" <<< "$SSHPASS" 2>/dev/null || true

# Upload files
scp -o StrictHostKeyChecking=no -r /c/Users/HP/Desktop/madrasti/dist/* root@31.97.46.103:/var/www/html/
