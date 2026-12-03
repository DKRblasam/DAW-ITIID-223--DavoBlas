from flask_mysqldb import MySQL

mysql_ = MySQL()


class Config:
    MYSQL_HOST = "127.0.0.1"
    MYSQL_USER = "root"
    MYSQL_PASSWORD = "root"
    MYSQL_DB = "web_db"
    MYSQL_PORT = 3306
