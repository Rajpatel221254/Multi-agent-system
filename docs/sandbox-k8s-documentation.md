# Sandbox Service and Kubernetes Documentation introduction

## What this folder does
This folder builds a simple sandbox environment for previewing a frontend template in the browser. It creates a temporary Kubernetes pod for each sandbox, exposes it through a service, and uses a router to forward requests to the correct sandbox instance.

## In short
- The sandbox service starts a new isolated environment.
- Kubernetes creates a pod and a service for that environment.
- A router acts as a reverse proxy.
- The browser can open the template through a preview-style URL.

## Main parts

### 1. Sandbox server
The sandbox server is an Express API that exposes endpoints to manage sandbox creation.

Key purpose:
- Accepts a request to start a sandbox.
- Generates a unique sandbox ID.
- Creates a Kubernetes pod and service.
- Returns a preview URL.

### 2. Router
The router service receives incoming requests and forwards them to the correct sandbox service based on the host name.

Key purpose:
- Read the sandbox ID from the request host.
- Proxy the request to the matching sandbox service.
- Make the preview app appear as if it is running directly in the browser.

### 3. Kubernetes manifests
The Kubernetes files define the deployment and traffic routing for the system.

Key purpose:
- Run the router as a deployment.
- Expose the router through a service.
- Route traffic for preview domains and sandbox API requests.

## How the flow works
1. A request comes to the sandbox API.
2. The server creates a unique sandbox ID.
3. A pod is created in Kubernetes using the template image.
4. A Kubernetes service is created to expose that pod internally.
5. The router receives requests for the sandbox preview URL.
6. The router forwards the request to the correct sandbox service.
7. The template is displayed in the browser.

## Important files and what they do

- sandbox/server/src/app.js
  - Main Express app for the sandbox API.
  - Exposes health and start endpoints.

- sandbox/server/src/kubernetes/pod.js
  - Creates the Kubernetes pod for a sandbox.
  - Uses the template container image.

- sandbox/server/src/kubernetes/service.js
  - Creates a Kubernetes service for the pod.
  - Connects traffic to the correct sandbox instance.

- sandbox/server/src/kubernetes/config.js
  - Loads the Kubernetes client configuration.
  - Connects the Node app to the cluster.

- sandbox/router/src/app.js
  - Acts as the reverse proxy.
  - Sends requests to the relevant sandbox service using the host name.

- k8s/router-deployment.yml
  - Deploys the router service in Kubernetes.

- k8s/router-service.yml
  - Exposes the router inside the cluster.

- k8s/ingress.yml
  - Routes incoming traffic.
  - Sends preview traffic to the router.
  - Sends sandbox API requests to the sandbox service.

## My analysis
This is a good basic architecture for isolated preview environments. It is simple, modular, and easy to understand.

What is strong:
- Clear separation between API, proxy, and Kubernetes resources.
- Each sandbox gets its own identity and routing path.
- The use of reverse proxy makes previewing easy.

What can be improved:
- Add cleanup logic for stopped or expired sandboxes.
- Add readiness checks before exposing the preview URL.
- Add authentication or access control.
- Improve error handling for failed pod creation.
- Use proper domain management instead of a simple local preview style URL.

## Final summary
This folder is a lightweight sandbox hosting system. It creates temporary Kubernetes pods for web templates, exposes them through services, and uses a router to show the app in the browser through a preview URL.
