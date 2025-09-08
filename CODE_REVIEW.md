# Code Review

## Bugs and Refactoring

1. The application failed to render anything because it's trying to manipulate a DOM element that doesn't exist. This can be fixed by making sure that it was targeting an element with id 'root' in the HTML file - which exists. Make sure the script is loaded at the end of the body; the code should wrapped in a DOMContentLoaded event listener to ensure the script is not loaded before the DOM is fully parsed.

   ```typescript
   const App = () => {
    // There is an element with id 'root' in the HTML file.
    // However, if this script is loaded before the DOM is fully parsed, document.getElementById('root') will return null.
    // To fix this ensure the script is loaded at the end of the body or wrap this code in a DOMContentLoaded event listener.
        function initializeUI() {
            const container = document.getElementById('root');
            if (!container){
                console.error("Root container not found");
                return;
            }
        
            container.innerHTML = ` 
                <header>
                    <h1>Treeconomy</h1>
                    <p>Monitoring Global Reforestation Efforts</p>
                </header>
                <main>
                    <div id="projects-container" class="projects-container" aria-live="polite">
                        <div class="loading">Loading projects...</div>
                    </div>
                </main>
            `;
        }

        document.addEventListener('DOMContentLoaded', () => { 
            initializeUI();
        });

        fetchProjects();
    };
   ```

2. The backend server doesn't run after following the README.md commands. It gives the error:
   > ERROR: Could not open requirements file: [Errno 2] No such file or directory: 'requirements.txt'".

   This is because the requirements.txt file was is missing so the backend would not be able to run, as the packages would not be able to be downloaded and used, to fix this add a requirements.txt with the latest stable version of Flask. Also add the latest stable version of `Flask-Cors` as it will be needed later to handle CORS errors.

   ```python
   Flask==3.1.2

   Flask-Cors==6.0.1
   ```

3. The API can not be called by the frontend/client. There is a CORS error preventing the frontend Next.js app from making a fetch request to /api/projects'. CORS allows us to make a request from our client to our server. To fix this install Flask CORS package: <https://pypi.org/project/flask-cors/> and wrap the app environment in it to enable all routes. It has been scoped only to end points containing "/api/projects" and the API calls can only be accessed from the domain <http://localhost:3000>, where the frontend is running. This will need to be updated to support production.

   ```python
   from flask_cors import CORS

   CORS(app, resources={r"/api/projects*": {"origins": "http://localhost:3000*"}})
   ```

4. The frontend crashed due to the fetch call returning an unexpected type, leading to a type error. The UI is expecting an array of objects to be returned during the get request. This array is meant to be stored in the projects state, however, the API returns an object - which can not be mapped through. To fix this store the value of the projects key that is returned by the API data in the projects state.
   `setProjects(data.projects)`

5. The GET query request's logic does not work in the backend, it keeps returning the same project, no matter the id that is passed in the URI parameter. This should fixed, so that it returns a JSON object, with the correct result an send an error message when a project with the request parameter id doesn't exist.

   ```python
   @app.route('/api/projects/<int:project_id>', methods=['GET'])
   def get_project(project_id):
       for project in projects:
           if project['id'] == project_id:
               return jsonify(project), 200
       return jsonify({'message': 'Project not found'}), 404
   ```

6. The logic for the post request does not work as it keeps setting the same id (1) from each request body sent. This has been fixed by generating a new id when a new object body is sent in the request. Error handling should also be present to make sure that the post request body received had the expected data structure.

   ```python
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
   ```

7. The code should be refactored in the backend by extracting the projects list and placing it outside the api function's scope. This increases reusability, makes the data easier to access and leads to it being the one source of truth; which would also make it easier for testing that the API functions were working as expected.
8. jsonify needs to be utlised in the the API responses. It is needed in some versions of Flask to convert a dictionary into a JSON response. Flask was updated last month to support returning dictionaries directly without jsonify to create a JSON response. However this version of flask is not specified in this code as the `requirements.tsx` file was not present, so it is better to be safe and use it to return JSON objects and status codes.

   ```python
   return jsonify({'projects': projects}), 200
   ```

9. The logic in the backend needs to be built upon, so the carbon capture is calculated in the backend API in tonnes per year. This value is also now being returned in the API response bodies and calculated in the POST requests. A functions called `calculate_co2_captured_tonnes_per_year` needs to be created to calculate this and some missing dummy data for the `trees_planted` key in the project dictionary should be added.

   ``` python
   # Assuming an average of 22 kg of CO2 captured per tree per year
   average_co2_captured_per_tree_per_year_kg = 22
   
   # Function to calculate CO2 captured per year in tonnes
   def calculate_co2_captured_tonnes_per_year(trees_planted):
       return (trees_planted * average_co2_captured_per_tree_per_year_kg) / 1000
   
   ```

10. The property `carbon_capture` should be removed in the Next app within the `ProjectCard.tsx` component and `co2_captured_tonnes_per_year` was used in the `ProjectCard.tsx` code instead of `carbon_capture` (when rendering the data for tonnes of CO₂ captured/year), so that the bug which made it so the number 0 always showed would be solved. This should be done as the key `carbon_capture`, does not exist in the response API project object.

    ```typescript
    <p>
        <span className={styles.stat}> 
          {/* The correct property to use is co2_captured_tonnes_per_year */}
          {new Intl.NumberFormat().format(project.co2_captured_tonnes_per_year || 0)}
        </span>{" "}
        tonnes of CO₂ captured/year
    </p>
    ```

11. In the `ProjectCard.tsx` UI component the repetitive code for `trees_planted` should be removed and the extra type assertion as it is always a number.
12. Stop the repetition of the Project interface and create a type folder, where you store all you types. The Project type can then be imported into files which utilise it, to avoid mistakes.

   ``` typescript
   interface Project {
     id: number;
     name: string;
     location: string;
     trees_planted: number;
     co2_captured_tonnes_per_year: number;
   }

   export type { Project };
   ```

13. The `renderContent` is called directly as a function in the UI, which is bad code practice. Components should only be used in JSX. You should not call them as regular functions. React should call it as it allows the library to orchestrate rendering. It should also have a capital letter for the first letter of the functions name as Typescript and Javascript are type sensitive and React interprets lowercase JSX tags as built-in DOM elements.

    ```<RenderContent />```

14. The RenderContent component needs to also be refactored into a separate file, along with the rendering logic into a separate function for better readability
15. Error handling for 404 and 500 errors should be added in the backend API.

    ``` python
    # Error handling for 404 errors
    @app.errorhandler(404)
    def not_found(e):
        return jsonify(error="Not Found"), 404
    
    # Error handling for 500 errors
    @app.errorhandler(500)
    def server_error(e):
        app.logger.error("Server error: %s", e)
        return {"error": "Internal Server Error"}, 500
     ```

16. A cleanup function should added to abort fetch on component unmount. If the component unmounts before the fetch completes, this will prevent setting state on an unmounted component.

    ```typescript
     useEffect(() => {
        const controller = new AbortController();

        const fetchProjects = async () => { ... }

        fetchProjects();

        return () => {
          controller.abort();
        }
     }, []);
    ```

17. Changed the html tag from div to a section tag for better semantics/accessibility

    ``` typescript
    <section className={styles.projectsContainer} aria-live="polite">
      <RenderContent />
    </section>
    ```

18. Gave the loading div an aria-busy attribute for better accessibility and the error div a role of alert so it's announced immediately.

    ``` typescript
    <div aria-busy={loading} className={styles.loading}>Loading projects...</div>
    ```

    ``` typescript
    <div role="alert" className={styles.error}>{error}</div>
    ```

19. The box shadow styling in Home.module.css was uncommented, defined it to restores the subtle depth for the cards and make the hover effect visually meaningful.
20. Get rid of the default margin and padding, by setting them to zero.
21. Making a custom hook for fetch requests, which can handle loading states and errors, to avoid code repetition.
22. Removed the repetitive rendering for `trees_planted` and the extra type assertion in the the `ProjectCard.tsx` UI component as `trees_planted` is always a number.
23. The API is sending an incorrect response code for the GET request. It should be 200, not 201. 201 status code indicates that the HTTP request has led to the creation of a resource, which happens in POST requests, while a 200 status code indicates that a request has succeeded.

## Future Improvements

1. Increased error handing can be added to the code. For example adding an ErrorBoundary in the UI.
2. Remove the hard-coded API URL and use environment variables. That makes switching between dev/staging/production easier.
3. There can be separate config files created for each environment.
4. Something like the factory pattern could be utilised in the Flask backend. It is flexible and spins up apps with different configs for tests, CLI scripts, or workers. It also keeps the code modular and let's you run tests and isolate configs easily.
5. Increase unit testing in both the frontend and the backend. This can be done with pytest, jest, react testing library. Playwright or cypress can be used for e2e testing when the application becomes more complex.
6. Increase security by adopting input validation in the backend. This can be done with something like pydantic or marshmallow.
7. Utilise a monitoring service like Data-dog.
8. Improve security by adding some rate limiting to stop brute force attacks, This can be done with flask_limiter.
9. A state management tool like Redux can be added, when the application becomes more complex.
10. The use of the app router directory in Next.js should be considered as server side components would be the default, which would lead to a faster first contentful page and data could be cashed, also time based data revalidation could be used with the next revalidate option, when the API call are made - allowing the data to be cashed.
11. Coding methodologies like Test Drive Development (TDD) and Component Driven Development (CDD) can be looked into to make sure the application remains reliable and to reduce code repetition - DRY.