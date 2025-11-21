#ifdef GL_ES
precision mediump float;
#endif
uniform vec2 u_resolution;
uniform float u_time;
void main() {
    vec2 st=(gl_FragCoord.xy*2.-u_resolution)/min(u_resolution.x,u_resolution.y);vec3 c=vec3(0.0);vec2 p=st;
    for(float i=1.0;i<4.0;i++){p.x += 0.3 / i * sin(i * 3.0 * p.y + u_time);p.y += 0.3 / i * cos(i * 3.0 * p.x + u_time);float ang = atan(p.y, p.x);float d = length(p);c += vec3(sin(ang * 3.0 + u_time),cos(d * 10.0 - u_time),sin(ang - u_time));}
    c=abs(c)/3.0; gl_FragColor = vec4(c, 1.0);
}