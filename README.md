# API Gateway + Lambda (Terraform)

Terraform configuration that provisions an AWS **HTTP API** (API Gateway v2) backed by a **Node.js Lambda function**. All requests are routed to the Lambda via a `$default` proxy integration.

## Architecture

```
Client --> API Gateway (HTTP API) --> Lambda (Node.js) --> CloudWatch Logs
```

- **API Gateway (HTTP API v2)** — single `$default` route, `AWS_PROXY` integration, auto-deployed `$default` stage with access logging.
- **Lambda** — `nodejs20.x`, packaged from `lambda/` via the `archive_file` data source.
- **IAM** — dedicated execution role for the Lambda with the AWS managed `AWSLambdaBasicExecutionRole` policy attached.
- **CloudWatch Logs** — separate log groups for the Lambda function and the API Gateway access logs (14-day retention).

## Prerequisites

- [Terraform](https://developer.hashicorp.com/terraform/downloads) >= 1.5.0
- AWS credentials configured (e.g. `aws configure` or SSO) with permissions to manage Lambda, API Gateway v2, IAM, and CloudWatch Logs.
- Node.js (only needed if you modify the Lambda source in `lambda/`).

## Usage

```bash
terraform init
terraform plan -out=tfplan
terraform apply "tfplan"
```

After apply, the HTTP API's invoke URL is printed as an output:

```bash
terraform output api_endpoint
```

Test it:

```bash
curl "$(terraform output -raw api_endpoint)hello"
```

## File layout

| File | Purpose |
|---|---|
| `versions.tf` | Terraform and provider version constraints |
| `providers.tf` | AWS provider configuration |
| `variables.tf` | Input variables (region, naming, runtime, memory, timeout, stage) |
| `iam.tf` | Lambda execution IAM role and policy attachment |
| `lambda.tf` | Lambda function and its CloudWatch log group |
| `api_gateway.tf` | HTTP API, integration, route, stage, and invoke permission |
| `outputs.tf` | API endpoint and Lambda identifiers |
| `lambda/index.js` | Sample Lambda handler (returns method/path as JSON) |

## Variables

| Name | Default | Description |
|---|---|---|
| `aws_region` | `us-east-1` | AWS region to deploy into |
| `project_name` | `http-api-lambda` | Prefix used for all resource names |
| `lambda_runtime` | `nodejs20.x` | Lambda runtime |
| `lambda_timeout` | `10` | Lambda timeout (seconds) |
| `lambda_memory_size` | `128` | Lambda memory (MB) |
| `stage_name` | `$default` | API Gateway stage name |

Override any of these via a `*.tfvars` file (not committed) or `-var` flags.

## Cleanup

```bash
terraform destroy
```

## Author

Sachin Gate
