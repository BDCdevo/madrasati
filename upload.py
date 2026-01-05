import paramiko
from scp import SCPClient
import os

# Server details
HOST = '31.97.46.103'
USER = 'root'
PASSWORD = 'i.1Y/1n5FsOc5.J1wWG,'
REMOTE_PATH = '/var/www/html/'
LOCAL_PATH = r'C:\Users\HP\Desktop\madrasti\dist'

def create_ssh_client():
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(HOST, username=USER, password=PASSWORD)
    return client

def upload_files():
    print(f"Connecting to {HOST}...")
    ssh = create_ssh_client()

    # Create directory if not exists
    print("Creating directory on server...")
    stdin, stdout, stderr = ssh.exec_command(f'mkdir -p {REMOTE_PATH}')
    stdout.read()

    # Clear old files
    print("Clearing old files...")
    stdin, stdout, stderr = ssh.exec_command(f'rm -rf {REMOTE_PATH}*')
    stdout.read()

    print("Uploading files...")
    with SCPClient(ssh.get_transport()) as scp:
        # Upload all files from dist
        for item in os.listdir(LOCAL_PATH):
            local_item = os.path.join(LOCAL_PATH, item)
            print(f"  Uploading: {item}")
            if os.path.isdir(local_item):
                scp.put(local_item, remote_path=REMOTE_PATH, recursive=True)
            else:
                scp.put(local_item, remote_path=REMOTE_PATH)

    print("\nUpload complete!")
    print(f"Website should be available at: http://{HOST}/")

    ssh.close()

if __name__ == '__main__':
    upload_files()
