output "existing_instance_id" {
  value = data.aws_instance.existing_ec2.id
}

output "existing_instance_type" {
  value = data.aws_instance.existing_ec2.instance_type
}

output "existing_private_ip" {
  value = data.aws_instance.existing_ec2.private_ip
}

output "existing_subnet_id" {
  value = data.aws_instance.existing_ec2.subnet_id
}
output "existing_vpc_id" {
  value = data.aws_vpc.existing_vpc.id
}

output "existing_subnet_cidr" {
  value = data.aws_subnet.existing_subnet.cidr_block
}
output "existing_security_group_id" {
  value = data.aws_security_group.existing_sg.id
}

output "existing_security_group_name" {
  value = data.aws_security_group.existing_sg.name
}
output "existing_igw_id" {
  value = data.aws_internet_gateway.existing_igw.id
}
output "existing_route_table_id" {
  value = data.aws_route_table.existing_rt.id
}
output "existing_subnet_2_id" {
  value = data.aws_subnet.existing_subnet_2.id
}
output "alb_dns_name" {
  description = "Application Load Balancer DNS name"
  value       = aws_lb.project_alb.dns_name
}

output "alb_arn" {
  description = "Application Load Balancer ARN"
  value       = aws_lb.project_alb.arn
}
output "existing_subnet_2_az" {
  value = data.aws_subnet.existing_subnet_2.availability_zone
}

output "existing_subnet_3_id" {
  value = data.aws_subnet.existing_subnet_3.id
}

output "existing_subnet_3_az" {
  value = data.aws_subnet.existing_subnet_3.availability_zone
}
