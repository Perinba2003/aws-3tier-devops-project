data "aws_security_group" "existing_sg" {
  id = "sg-055adc35db7b47d7e"
}
resource "aws_security_group" "alb_sg" {
  name        = "devops-alb-sg"
  description = "Security group for Application Load Balancer"
  vpc_id      = data.aws_vpc.existing_vpc.id

  ingress {
    description = "Allow HTTP traffic"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "DevOps-ALB-SG"
  }
}
resource "aws_vpc_security_group_ingress_rule" "allow_alb_to_ec2" {
  security_group_id            = data.aws_security_group.existing_sg.id
  referenced_security_group_id = aws_security_group.alb_sg.id

  ip_protocol = "tcp"
  from_port   = 8000
  to_port     = 8000

  description = "Allow traffic from ALB to FastAPI application"
}
