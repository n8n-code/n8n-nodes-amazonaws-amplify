import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create App",
					"value": "Create App",
					"action": "Create App",
					"description": " Creates a new Amplify app. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps"
						}
					}
				},
				{
					"name": "List Apps",
					"value": "List Apps",
					"action": "List Apps",
					"description": " Returns a list of the existing Amplify apps. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps"
						}
					}
				},
				{
					"name": "Create Backend Environment",
					"value": "Create Backend Environment",
					"action": "Create Backend Environment",
					"description": " Creates a new backend environment for an Amplify app. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/backendenvironments"
						}
					}
				},
				{
					"name": "List Backend Environments",
					"value": "List Backend Environments",
					"action": "List Backend Environments",
					"description": " Lists the backend environments for an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/backendenvironments"
						}
					}
				},
				{
					"name": "Create Branch",
					"value": "Create Branch",
					"action": "Create Branch",
					"description": " Creates a new branch for an Amplify app. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches"
						}
					}
				},
				{
					"name": "List Branches",
					"value": "List Branches",
					"action": "List Branches",
					"description": " Lists the branches of an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches"
						}
					}
				},
				{
					"name": "Create Deployment",
					"value": "Create Deployment",
					"action": "Create Deployment",
					"description": " Creates a deployment for a manually deployed Amplify app. Manually deployed apps are not connected to a repository. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/deployments"
						}
					}
				},
				{
					"name": "Create Domain Association",
					"value": "Create Domain Association",
					"action": "Create Domain Association",
					"description": " Creates a new domain association for an Amplify app. This action associates a custom domain with the Amplify app ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/domains"
						}
					}
				},
				{
					"name": "List Domain Associations",
					"value": "List Domain Associations",
					"action": "List Domain Associations",
					"description": " Returns the domain associations for an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/domains"
						}
					}
				},
				{
					"name": "Create Webhook",
					"value": "Create Webhook",
					"action": "Create Webhook",
					"description": " Creates a new webhook on an Amplify app. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/webhooks"
						}
					}
				},
				{
					"name": "List Webhooks",
					"value": "List Webhooks",
					"action": "List Webhooks",
					"description": " Returns a list of webhooks for an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/webhooks"
						}
					}
				},
				{
					"name": "Delete App",
					"value": "Delete App",
					"action": "Delete App",
					"description": " Deletes an existing Amplify app specified by an app ID. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apps/{{$parameter[\"appId\"]}}"
						}
					}
				},
				{
					"name": "Get App",
					"value": "Get App",
					"action": "Get App",
					"description": " Returns an existing Amplify app by appID. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}"
						}
					}
				},
				{
					"name": "Update App",
					"value": "Update App",
					"action": "Update App",
					"description": " Updates an existing Amplify app. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}"
						}
					}
				},
				{
					"name": "Delete Backend Environment",
					"value": "Delete Backend Environment",
					"action": "Delete Backend Environment",
					"description": " Deletes a backend environment for an Amplify app. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apps/{{$parameter[\"appId\"]}}/backendenvironments/{{$parameter[\"environmentName\"]}}"
						}
					}
				},
				{
					"name": "Get Backend Environment",
					"value": "Get Backend Environment",
					"action": "Get Backend Environment",
					"description": " Returns a backend environment for an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/backendenvironments/{{$parameter[\"environmentName\"]}}"
						}
					}
				},
				{
					"name": "Delete Branch",
					"value": "Delete Branch",
					"action": "Delete Branch",
					"description": " Deletes a branch for an Amplify app. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}"
						}
					}
				},
				{
					"name": "Get Branch",
					"value": "Get Branch",
					"action": "Get Branch",
					"description": " Returns a branch for an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}"
						}
					}
				},
				{
					"name": "Update Branch",
					"value": "Update Branch",
					"action": "Update Branch",
					"description": " Updates a branch for an Amplify app. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}"
						}
					}
				},
				{
					"name": "Delete Domain Association",
					"value": "Delete Domain Association",
					"action": "Delete Domain Association",
					"description": " Deletes a domain association for an Amplify app. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apps/{{$parameter[\"appId\"]}}/domains/{{$parameter[\"domainName\"]}}"
						}
					}
				},
				{
					"name": "Get Domain Association",
					"value": "Get Domain Association",
					"action": "Get Domain Association",
					"description": " Returns the domain information for an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/domains/{{$parameter[\"domainName\"]}}"
						}
					}
				},
				{
					"name": "Update Domain Association",
					"value": "Update Domain Association",
					"action": "Update Domain Association",
					"description": " Creates a new domain association for an Amplify app.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/domains/{{$parameter[\"domainName\"]}}"
						}
					}
				},
				{
					"name": "Delete Job",
					"value": "Delete Job",
					"action": "Delete Job",
					"description": " Deletes a job for a branch of an Amplify app. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/jobs/{{$parameter[\"jobId\"]}}"
						}
					}
				},
				{
					"name": "Get Job",
					"value": "Get Job",
					"action": "Get Job",
					"description": " Returns a job for a branch of an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/jobs/{{$parameter[\"jobId\"]}}"
						}
					}
				},
				{
					"name": "Delete Webhook",
					"value": "Delete Webhook",
					"action": "Delete Webhook",
					"description": " Deletes a webhook. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "Get Webhook",
					"value": "Get Webhook",
					"action": "Get Webhook",
					"description": " Returns the webhook information that corresponds to a specified webhook ID. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "Update Webhook",
					"value": "Update Webhook",
					"action": "Update Webhook",
					"description": " Updates a webhook. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "Generate Access Logs",
					"value": "Generate Access Logs",
					"action": "Generate Access Logs",
					"description": " Returns the website access logs for a specific time range using a presigned URL. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/accesslogs"
						}
					}
				},
				{
					"name": "Get Artifact URL",
					"value": "Get Artifact URL",
					"action": "Get Artifact URL",
					"description": " Returns the artifact info that corresponds to an artifact id. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/artifacts/{{$parameter[\"artifactId\"]}}"
						}
					}
				},
				{
					"name": "List Artifacts",
					"value": "List Artifacts",
					"action": "List Artifacts",
					"description": " Returns a list of artifacts for a specified app, branch, and job. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/jobs/{{$parameter[\"jobId\"]}}/artifacts"
						}
					}
				},
				{
					"name": "List Jobs",
					"value": "List Jobs",
					"action": "List Jobs",
					"description": " Lists the jobs for a branch of an Amplify app. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/jobs"
						}
					}
				},
				{
					"name": "Start Job",
					"value": "Start Job",
					"action": "Start Job",
					"description": " Starts a new job for a branch of an Amplify app. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/jobs"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": " Returns a list of tags for a specified Amazon Resource Name (ARN). ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": " Tags the resource with a tag key and value. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Start Deployment",
					"value": "Start Deployment",
					"action": "Start Deployment",
					"description": " Starts a deployment for a manually deployed app. Manually deployed apps are not connected to a repository. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/deployments/start"
						}
					}
				},
				{
					"name": "Stop Job",
					"value": "Stop Job",
					"action": "Stop Job",
					"description": " Stops a job that is in progress for a branch of an Amplify app. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apps/{{$parameter[\"appId\"]}}/branches/{{$parameter[\"branchName\"]}}/jobs/{{$parameter[\"jobId\"]}}/stop"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": " Untags a resource with a specified Amazon Resource Name (ARN). ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": " The name for an Amplify app. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The description for an Amplify app. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"type": "string",
			"default": "",
			"description": " The repository for an Amplify app. ",
			"routing": {
				"send": {
					"property": "repository",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"type": "options",
			"default": "WEB",
			"description": " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
			"options": [
				{
					"name": "WEB",
					"value": "WEB"
				},
				{
					"name": "WEB DYNAMIC",
					"value": "WEB_DYNAMIC"
				},
				{
					"name": "WEB COMPUTE",
					"value": "WEB_COMPUTE"
				}
			],
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Iam Service Role Arn",
			"name": "iamServiceRoleArn",
			"type": "string",
			"default": "",
			"description": " The AWS Identity and Access Management (IAM) service role for an Amplify app. ",
			"routing": {
				"send": {
					"property": "iamServiceRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "OAuth Token",
			"name": "oauthToken",
			"type": "string",
			"default": "",
			"description": "<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href=\"https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth\">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>",
			"routing": {
				"send": {
					"property": "oauthToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "accessToken",
			"type": "string",
			"default": "",
			"description": "<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href=\"https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth\">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>",
			"routing": {
				"send": {
					"property": "accessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Environment Variables",
			"name": "environmentVariables",
			"type": "json",
			"default": "{}",
			"description": " The environment variables map for an Amplify app. ",
			"routing": {
				"send": {
					"property": "environmentVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Enable Branch Auto Build",
			"name": "enableBranchAutoBuild",
			"type": "boolean",
			"default": true,
			"description": " Enables the auto building of branches for an Amplify app. ",
			"routing": {
				"send": {
					"property": "enableBranchAutoBuild",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Enable Branch Auto Deletion",
			"name": "enableBranchAutoDeletion",
			"type": "boolean",
			"default": true,
			"description": " Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ",
			"routing": {
				"send": {
					"property": "enableBranchAutoDeletion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Enable Basic Auth",
			"name": "enableBasicAuth",
			"type": "boolean",
			"default": true,
			"description": " Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ",
			"routing": {
				"send": {
					"property": "enableBasicAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth Credentials",
			"name": "basicAuthCredentials",
			"type": "string",
			"default": "",
			"description": " The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.",
			"routing": {
				"send": {
					"property": "basicAuthCredentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Custom Rules",
			"name": "customRules",
			"type": "json",
			"default": "[\n  {\n    \"target\": {},\n    \"status\": {},\n    \"condition\": {}\n  }\n]",
			"description": " The custom rewrite and redirect rules for an Amplify app. ",
			"routing": {
				"send": {
					"property": "customRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": " The tag for an Amplify app. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Build Spec",
			"name": "buildSpec",
			"type": "string",
			"default": "",
			"description": " The build specification (build spec) file for an Amplify app build. ",
			"routing": {
				"send": {
					"property": "buildSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Custom Headers",
			"name": "customHeaders",
			"type": "string",
			"default": "",
			"description": "The custom HTTP headers for an Amplify app.",
			"routing": {
				"send": {
					"property": "customHeaders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Branch Creation",
			"name": "enableAutoBranchCreation",
			"type": "boolean",
			"default": true,
			"description": " Enables automated branch creation for an Amplify app. ",
			"routing": {
				"send": {
					"property": "enableAutoBranchCreation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Auto Branch Creation Patterns",
			"name": "autoBranchCreationPatterns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " The automated branch creation glob patterns for an Amplify app. ",
			"routing": {
				"send": {
					"property": "autoBranchCreationPatterns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Auto Branch Creation Config",
			"name": "autoBranchCreationConfig",
			"type": "json",
			"default": "{\n  \"framework\": {},\n  \"enableAutoBuild\": {},\n  \"environmentVariables\": {},\n  \"basicAuthCredentials\": {},\n  \"enableBasicAuth\": {},\n  \"enablePerformanceMode\": {},\n  \"buildSpec\": {},\n  \"enablePullRequestPreview\": {},\n  \"pullRequestEnvironmentName\": {}\n}",
			"description": " Describes the automated branch creation configuration. ",
			"routing": {
				"send": {
					"property": "autoBranchCreationConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create App"
					]
				}
			}
		},
		{
			"displayName": "GET /apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Apps"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " A pagination token. If non-null, the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Apps"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of records to list in a single response. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Apps"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/backendenvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Environment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Name",
			"name": "environmentName",
			"type": "string",
			"default": "",
			"description": " The name for the backend environment. ",
			"routing": {
				"send": {
					"property": "environmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "stackName",
			"type": "string",
			"default": "",
			"description": " The AWS CloudFormation stack name of a backend environment. ",
			"routing": {
				"send": {
					"property": "stackName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "Deployment Artifacts",
			"name": "deploymentArtifacts",
			"type": "string",
			"default": "",
			"description": " The name of deployment artifacts. ",
			"routing": {
				"send": {
					"property": "deploymentArtifacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/backendenvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Environments"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Environments"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "environmentName",
			"description": " The name of the backend environment ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "environmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Environments"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " A pagination token. Set to null to start listing backend environments from the start. If a non-null pagination token is returned in a result, pass its value in here to list more backend environments. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Environments"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of records to list in a single response. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Environments"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/branches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": " The name for the branch. ",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The description for the branch. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Stage",
			"name": "stage",
			"type": "options",
			"default": "PRODUCTION",
			"description": " Describes the current stage for the branch. ",
			"options": [
				{
					"name": "PRODUCTION",
					"value": "PRODUCTION"
				},
				{
					"name": "BETA",
					"value": "BETA"
				},
				{
					"name": "DEVELOPMENT",
					"value": "DEVELOPMENT"
				},
				{
					"name": "EXPERIMENTAL",
					"value": "EXPERIMENTAL"
				},
				{
					"name": "PULL REQUEST",
					"value": "PULL_REQUEST"
				}
			],
			"routing": {
				"send": {
					"property": "stage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Framework",
			"name": "framework",
			"type": "string",
			"default": "",
			"description": " The framework for the branch. ",
			"routing": {
				"send": {
					"property": "framework",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Notification",
			"name": "enableNotification",
			"type": "boolean",
			"default": true,
			"description": " Enables notifications for the branch. ",
			"routing": {
				"send": {
					"property": "enableNotification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Build",
			"name": "enableAutoBuild",
			"type": "boolean",
			"default": true,
			"description": " Enables auto building for the branch. ",
			"routing": {
				"send": {
					"property": "enableAutoBuild",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Environment Variables",
			"name": "environmentVariables",
			"type": "json",
			"default": "{}",
			"description": " The environment variables for the branch. ",
			"routing": {
				"send": {
					"property": "environmentVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth Credentials",
			"name": "basicAuthCredentials",
			"type": "string",
			"default": "",
			"description": " The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.",
			"routing": {
				"send": {
					"property": "basicAuthCredentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Basic Auth",
			"name": "enableBasicAuth",
			"type": "boolean",
			"default": true,
			"description": " Enables basic authorization for the branch. ",
			"routing": {
				"send": {
					"property": "enableBasicAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Performance Mode",
			"name": "enablePerformanceMode",
			"type": "boolean",
			"default": true,
			"description": "<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>",
			"routing": {
				"send": {
					"property": "enablePerformanceMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": " The tag for the branch. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Build Spec",
			"name": "buildSpec",
			"type": "string",
			"default": "",
			"description": " The build specification (build spec) file for an Amplify app build. ",
			"routing": {
				"send": {
					"property": "buildSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Ttl",
			"name": "ttl",
			"type": "string",
			"default": "",
			"description": " The content Time to Live (TTL) for the website in seconds. ",
			"routing": {
				"send": {
					"property": "ttl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": " The display name for a branch. This is used as the default domain prefix. ",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Pull Request Preview",
			"name": "enablePullRequestPreview",
			"type": "boolean",
			"default": true,
			"description": " Enables pull request previews for this branch. ",
			"routing": {
				"send": {
					"property": "enablePullRequestPreview",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Environment Name",
			"name": "pullRequestEnvironmentName",
			"type": "string",
			"default": "",
			"description": " The Amplify environment name for the pull request. ",
			"routing": {
				"send": {
					"property": "pullRequestEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Arn",
			"name": "backendEnvironmentArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ",
			"routing": {
				"send": {
					"property": "backendEnvironmentArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/branches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " A pagination token. Set to null to start listing branches from the start. If a non-null pagination token is returned in a result, pass its value in here to list more branches. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of records to list in a single response. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/branches/{branchName}/deployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for the branch, for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "File Map",
			"name": "fileMap",
			"type": "json",
			"default": "{}",
			"description": " An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ",
			"routing": {
				"send": {
					"property": "fileMap",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/domains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": " The domain name for the domain association. ",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Sub Domain",
			"name": "enableAutoSubDomain",
			"type": "boolean",
			"default": true,
			"description": " Enables the automated creation of subdomains for branches. ",
			"routing": {
				"send": {
					"property": "enableAutoSubDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sub Domain Settings",
			"name": "subDomainSettings",
			"type": "json",
			"default": "[\n  {\n    \"branchName\": {}\n  }\n]",
			"description": " The setting for the subdomain. ",
			"routing": {
				"send": {
					"property": "subDomainSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Auto Sub Domain Creation Patterns",
			"name": "autoSubDomainCreationPatterns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " Sets the branch patterns for automatic subdomain creation. ",
			"routing": {
				"send": {
					"property": "autoSubDomainCreationPatterns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Auto Sub Domain IAM Role",
			"name": "autoSubDomainIAMRole",
			"type": "string",
			"default": "",
			"description": " The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ",
			"routing": {
				"send": {
					"property": "autoSubDomainIAMRole",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Association"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/domains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Associations"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Associations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " A pagination token. Set to null to start listing apps from the start. If non-null, a pagination token is returned in a result. Pass its value in here to list more projects. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Associations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of records to list in a single response. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Associations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Associations"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": " The name for a branch that is part of an Amplify app. ",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The description for a webhook. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " A pagination token. Set to null to start listing webhooks from the start. If non-null,the pagination token is returned in a result. Pass its value in here to list more webhooks. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of records to list in a single response. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apps/{appId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete App"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete App"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete App"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get App"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get App"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get App"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": " The name for an Amplify app. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The description for an Amplify app. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"type": "options",
			"default": "WEB",
			"description": " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
			"options": [
				{
					"name": "WEB",
					"value": "WEB"
				},
				{
					"name": "WEB DYNAMIC",
					"value": "WEB_DYNAMIC"
				},
				{
					"name": "WEB COMPUTE",
					"value": "WEB_COMPUTE"
				}
			],
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Iam Service Role Arn",
			"name": "iamServiceRoleArn",
			"type": "string",
			"default": "",
			"description": " The AWS Identity and Access Management (IAM) service role for an Amplify app. ",
			"routing": {
				"send": {
					"property": "iamServiceRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Environment Variables",
			"name": "environmentVariables",
			"type": "json",
			"default": "{}",
			"description": " The environment variables for an Amplify app. ",
			"routing": {
				"send": {
					"property": "environmentVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Enable Branch Auto Build",
			"name": "enableBranchAutoBuild",
			"type": "boolean",
			"default": true,
			"description": " Enables branch auto-building for an Amplify app. ",
			"routing": {
				"send": {
					"property": "enableBranchAutoBuild",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Enable Branch Auto Deletion",
			"name": "enableBranchAutoDeletion",
			"type": "boolean",
			"default": true,
			"description": " Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ",
			"routing": {
				"send": {
					"property": "enableBranchAutoDeletion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Enable Basic Auth",
			"name": "enableBasicAuth",
			"type": "boolean",
			"default": true,
			"description": " Enables basic authorization for an Amplify app. ",
			"routing": {
				"send": {
					"property": "enableBasicAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth Credentials",
			"name": "basicAuthCredentials",
			"type": "string",
			"default": "",
			"description": " The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.",
			"routing": {
				"send": {
					"property": "basicAuthCredentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Custom Rules",
			"name": "customRules",
			"type": "json",
			"default": "[\n  {\n    \"target\": {},\n    \"status\": {},\n    \"condition\": {}\n  }\n]",
			"description": " The custom redirect and rewrite rules for an Amplify app. ",
			"routing": {
				"send": {
					"property": "customRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Build Spec",
			"name": "buildSpec",
			"type": "string",
			"default": "",
			"description": " The build specification (build spec) file for an Amplify app build. ",
			"routing": {
				"send": {
					"property": "buildSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Custom Headers",
			"name": "customHeaders",
			"type": "string",
			"default": "",
			"description": "The custom HTTP headers for an Amplify app.",
			"routing": {
				"send": {
					"property": "customHeaders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Branch Creation",
			"name": "enableAutoBranchCreation",
			"type": "boolean",
			"default": true,
			"description": " Enables automated branch creation for an Amplify app. ",
			"routing": {
				"send": {
					"property": "enableAutoBranchCreation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Auto Branch Creation Patterns",
			"name": "autoBranchCreationPatterns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " Describes the automated branch creation glob patterns for an Amplify app. ",
			"routing": {
				"send": {
					"property": "autoBranchCreationPatterns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Auto Branch Creation Config",
			"name": "autoBranchCreationConfig",
			"type": "json",
			"default": "{\n  \"framework\": {},\n  \"enableAutoBuild\": {},\n  \"environmentVariables\": {},\n  \"basicAuthCredentials\": {},\n  \"enableBasicAuth\": {},\n  \"enablePerformanceMode\": {},\n  \"buildSpec\": {},\n  \"enablePullRequestPreview\": {},\n  \"pullRequestEnvironmentName\": {}\n}",
			"description": " Describes the automated branch creation configuration. ",
			"routing": {
				"send": {
					"property": "autoBranchCreationConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"type": "string",
			"default": "",
			"description": " The name of the repository for an Amplify app ",
			"routing": {
				"send": {
					"property": "repository",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "OAuth Token",
			"name": "oauthToken",
			"type": "string",
			"default": "",
			"description": "<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href=\"https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth\">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>",
			"routing": {
				"send": {
					"property": "oauthToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "accessToken",
			"type": "string",
			"default": "",
			"description": "<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href=\"https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth\">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>",
			"routing": {
				"send": {
					"property": "accessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update App"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apps/{appId}/backendenvironments/{environmentName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID of an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "environmentName",
			"required": true,
			"description": " The name of a backend environment of an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/backendenvironments/{environmentName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique id for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "environmentName",
			"required": true,
			"description": " The name for the backend environment. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Environment"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apps/{appId}/branches/{branchName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for the branch. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/branches/{branchName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for the branch. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/branches/{branchName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for the branch. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The description for the branch. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Framework",
			"name": "framework",
			"type": "string",
			"default": "",
			"description": " The framework for the branch. ",
			"routing": {
				"send": {
					"property": "framework",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Stage",
			"name": "stage",
			"type": "options",
			"default": "PRODUCTION",
			"description": " Describes the current stage for the branch. ",
			"options": [
				{
					"name": "PRODUCTION",
					"value": "PRODUCTION"
				},
				{
					"name": "BETA",
					"value": "BETA"
				},
				{
					"name": "DEVELOPMENT",
					"value": "DEVELOPMENT"
				},
				{
					"name": "EXPERIMENTAL",
					"value": "EXPERIMENTAL"
				},
				{
					"name": "PULL REQUEST",
					"value": "PULL_REQUEST"
				}
			],
			"routing": {
				"send": {
					"property": "stage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Notification",
			"name": "enableNotification",
			"type": "boolean",
			"default": true,
			"description": " Enables notifications for the branch. ",
			"routing": {
				"send": {
					"property": "enableNotification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Build",
			"name": "enableAutoBuild",
			"type": "boolean",
			"default": true,
			"description": " Enables auto building for the branch. ",
			"routing": {
				"send": {
					"property": "enableAutoBuild",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Environment Variables",
			"name": "environmentVariables",
			"type": "json",
			"default": "{}",
			"description": " The environment variables for the branch. ",
			"routing": {
				"send": {
					"property": "environmentVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth Credentials",
			"name": "basicAuthCredentials",
			"type": "string",
			"default": "",
			"description": " The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.",
			"routing": {
				"send": {
					"property": "basicAuthCredentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Basic Auth",
			"name": "enableBasicAuth",
			"type": "boolean",
			"default": true,
			"description": " Enables basic authorization for the branch. ",
			"routing": {
				"send": {
					"property": "enableBasicAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Performance Mode",
			"name": "enablePerformanceMode",
			"type": "boolean",
			"default": true,
			"description": "<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>",
			"routing": {
				"send": {
					"property": "enablePerformanceMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Build Spec",
			"name": "buildSpec",
			"type": "string",
			"default": "",
			"description": " The build specification (build spec) file for an Amplify app build. ",
			"routing": {
				"send": {
					"property": "buildSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Ttl",
			"name": "ttl",
			"type": "string",
			"default": "",
			"description": " The content Time to Live (TTL) for the website in seconds. ",
			"routing": {
				"send": {
					"property": "ttl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": " The display name for a branch. This is used as the default domain prefix. ",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Enable Pull Request Preview",
			"name": "enablePullRequestPreview",
			"type": "boolean",
			"default": true,
			"description": " Enables pull request previews for this branch. ",
			"routing": {
				"send": {
					"property": "enablePullRequestPreview",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Environment Name",
			"name": "pullRequestEnvironmentName",
			"type": "string",
			"default": "",
			"description": " The Amplify environment name for the pull request. ",
			"routing": {
				"send": {
					"property": "pullRequestEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Arn",
			"name": "backendEnvironmentArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ",
			"routing": {
				"send": {
					"property": "backendEnvironmentArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Branch"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apps/{appId}/domains/{domainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Association"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique id for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"required": true,
			"description": " The name of the domain. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Association"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/domains/{domainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Association"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique id for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"required": true,
			"description": " The name of the domain. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Association"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/domains/{domainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"required": true,
			"description": " The name of the domain. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Sub Domain",
			"name": "enableAutoSubDomain",
			"type": "boolean",
			"default": true,
			"description": " Enables the automated creation of subdomains for branches. ",
			"routing": {
				"send": {
					"property": "enableAutoSubDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Sub Domain Settings",
			"name": "subDomainSettings",
			"type": "json",
			"default": "[\n  {\n    \"branchName\": {}\n  }\n]",
			"description": " Describes the settings for the subdomain. ",
			"routing": {
				"send": {
					"property": "subDomainSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Auto Sub Domain Creation Patterns",
			"name": "autoSubDomainCreationPatterns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " Sets the branch patterns for automatic subdomain creation. ",
			"routing": {
				"send": {
					"property": "autoSubDomainCreationPatterns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Auto Sub Domain IAM Role",
			"name": "autoSubDomainIAMRole",
			"type": "string",
			"default": "",
			"description": " The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ",
			"routing": {
				"send": {
					"property": "autoSubDomainIAMRole",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Association"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apps/{appId}/branches/{branchName}/jobs/{jobId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for the branch, for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"required": true,
			"description": " The unique ID for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/branches/{branchName}/jobs/{jobId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The branch name for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"required": true,
			"description": " The unique ID for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "DELETE /webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Webhook"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": " The unique ID for a webhook. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Webhook"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Webhook"
					]
				}
			}
		},
		{
			"displayName": "GET /webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Webhook"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": " The unique ID for a webhook. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Webhook"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": " The unique ID for a webhook. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": " The name for a branch that is part of an Amplify app. ",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The description for a webhook. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/accesslogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Access Logs"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Access Logs"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": " The time at which the logs should start. The time range specified is inclusive of the start time. ",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Access Logs"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": " The time at which the logs should end. The time range specified is inclusive of the end time. ",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Access Logs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": " The name of the domain. ",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Access Logs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Access Logs"
					]
				}
			}
		},
		{
			"displayName": "GET /artifacts/{artifactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Artifact URL"
					]
				}
			}
		},
		{
			"displayName": "Artifact ID",
			"name": "artifactId",
			"required": true,
			"description": " The unique ID for an artifact. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Artifact URL"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Artifact URL"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/branches/{branchName}/jobs/{jobId}/artifacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name of a branch that is part of an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"required": true,
			"description": " The unique ID for a job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " A pagination token. Set to null to start listing artifacts from start. If a non-null pagination token is returned in a result, pass its value in here to list more artifacts. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of records to list in a single response. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/{appId}/branches/{branchName}/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for a branch. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " A pagination token. Set to null to start listing steps from the start. If a non-null pagination token is returned in a result, pass its value in here to list more steps. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of records to list in a single response. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/branches/{branchName}/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The branch name for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": " The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Type",
			"name": "jobType",
			"type": "options",
			"default": "RELEASE",
			"description": " Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ",
			"options": [
				{
					"name": "RELEASE",
					"value": "RELEASE"
				},
				{
					"name": "RETRY",
					"value": "RETRY"
				},
				{
					"name": "MANUAL",
					"value": "MANUAL"
				},
				{
					"name": "WEB HOOK",
					"value": "WEB_HOOK"
				}
			],
			"routing": {
				"send": {
					"property": "jobType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "Job Reason",
			"name": "jobReason",
			"type": "string",
			"default": "",
			"description": " A descriptive reason for starting this job. ",
			"routing": {
				"send": {
					"property": "jobReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "Commit ID",
			"name": "commitId",
			"type": "string",
			"default": "",
			"description": " The commit ID from a third-party repository provider for the job. ",
			"routing": {
				"send": {
					"property": "commitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": " The commit message from a third-party repository provider for the job. ",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "Commit Time",
			"name": "commitTime",
			"type": "string",
			"default": "",
			"description": " The commit date and time for the job. ",
			"routing": {
				"send": {
					"property": "commitTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": " The Amazon Resource Name (ARN) to use to list tags. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": " The Amazon Resource Name (ARN) to use to tag a resource. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": " The tags used to tag the resource. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/{appId}/branches/{branchName}/deployments/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Deployment"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Deployment"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for the branch, for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Deployment"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": " The job ID for this deployment, generated by the create deployment request. ",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Deployment"
					]
				}
			}
		},
		{
			"displayName": "Source URL",
			"name": "sourceUrl",
			"type": "string",
			"default": "",
			"description": " The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ",
			"routing": {
				"send": {
					"property": "sourceUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Deployment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Deployment"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apps/{appId}/branches/{branchName}/jobs/{jobId}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "appId",
			"required": true,
			"description": " The unique ID for an Amplify app. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"required": true,
			"description": " The name for the branch, for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"required": true,
			"description": " The unique id for the job. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": " The Amazon Resource Name (ARN) to use to untag a resource. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": " The tag keys to use to untag a resource. ",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
