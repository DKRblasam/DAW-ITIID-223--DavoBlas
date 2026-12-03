from config import Config, mysql_
from Controllers.controllerStudent import cStudentBP
from flask import Flask
from flask_cors import CORS


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    mysql_.init_app(app)
    CORS(app)

    app.register_blueprint(cStudentBP, url_prefix="/api/students")

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(port=4321, debug=True)
