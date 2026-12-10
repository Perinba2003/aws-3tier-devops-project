data "aws_internet_gateway" "existing_igw" {
  filter {
    name   = "attachment.vpc-id"
    values = ["vpc-0cbadccbc6e5a38d7"]
  }
}