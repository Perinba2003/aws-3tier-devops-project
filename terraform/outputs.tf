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