resource "aws_lb_target_group" "app_tg" {
  name     = "devops-app-tg"
  port     = 8000
  protocol = "HTTP"
  vpc_id   = data.aws_vpc.existing_vpc.id

  target_type = "instance"

  health_check {
    enabled             = true
    path                = "/"
    protocol            = "HTTP"
    port                = "traffic-port"
    matcher             = "200"
    interval            = 30
    healthy_threshold   = 2
    unhealthy_threshold = 2
  }

  tags = {
    Name = "DevOps-App-Target-Group"
  }
}
resource "aws_lb_target_group_attachment" "app_attachment" {
  target_group_arn = aws_lb_target_group.app_tg.arn
  target_id        = data.aws_instance.existing_ec2.id
  port             = 8000
}
