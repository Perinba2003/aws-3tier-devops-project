resource "aws_lb" "project_alb" {
  name               = "devops-project-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb_sg.id]

 subnets = [
  data.aws_subnet.existing_subnet.id,
  data.aws_subnet.existing_subnet_2.id,
  data.aws_subnet.existing_subnet_3.id
] 

  tags = {
    Name = "DevOps-Project-ALB"
  }
}
resource "aws_lb_listener" "http_listener" {
  load_balancer_arn = aws_lb.project_alb.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.app_tg.arn
  }
}
