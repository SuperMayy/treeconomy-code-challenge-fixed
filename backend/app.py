from flask import Flask, jsonify, request
from flask_cors import CORS # Import CORS so the API can be fetched by the frontend/Client
app = Flask(__name__)
CORS(app, resources={r"/api/projects*": {"origins": "http://localhost:3000*"}}) # Enable CORS for all routes

# Assuming an average of 22 kg of CO2 captured per tree per year
average_co2_captured_per_tree_per_year_kg = 22

# Function to calculate CO2 captured per year in tonnes
def calculate_co2_captured_tonnes_per_year(trees_planted):
    return (trees_planted * average_co2_captured_per_tree_per_year_kg) / 1000

# It would be better to extract the list to outside the fuctions so it can be reused
projects = [
    {'id': 1, 'name': 'Tree Planting', 'location': 'Kenya', 'trees_planted': 1000, 'co2_captured_tonnes_per_year': calculate_co2_captured_tonnes_per_year(1000)},
    {'id': 2, 'name': 'Forest Conservation', 'location': 'Brazil', 'trees_planted': 1481, 'co2_captured_tonnes_per_year': calculate_co2_captured_tonnes_per_year(1481)},
]

# Added error handling for 404 errors
@app.errorhandler(404)
def not_found(e):
    return jsonify(error="Not Found"), 404

# Added error handling for 500 errors
@app.errorhandler(500)
def server_error(e):
    app.logger.error("Server error: %s", e)
    return {"error": "Internal Server Error"}, 500

@app.route('/api/projects', methods=['GET'])
def get_projects():
    #Make sure to return the projects as JSON
    return jsonify({'projects': projects}), 201

@app.route('/api/projects', methods=['POST'])
def add_project():
    data = request.json
    #Updated logic to add a new project and calculate CO2 captured per year in tonnes
    id = len(projects) + 1
    new_project = {
        'id': id, 
        'name': data.get('name'),
        'location': data.get('location'),
        'trees_planted': data.get('trees_planted', 0),
        'co2_captured_tonnes_per_year': calculate_co2_captured_tonnes_per_year(data["trees_planted"]) if "trees_planted" in data else 0
    }
    projects.append(new_project)
    #Make sure to return the project as JSON
    return jsonify({'projects': new_project}), 201

@app.route('/api/projects/<int:project_id>', methods=['GET'])
def get_project(project_id):
    #Updated logic, so that it could return a single project by its ID as JSON and return 404 if not found
    for project in projects:
        if project['id'] == project_id:
            return jsonify(project), 200
    return jsonify({'message': 'Project not found'}), 404
        
if __name__ == '__main__':
    app.run(debug=True)
