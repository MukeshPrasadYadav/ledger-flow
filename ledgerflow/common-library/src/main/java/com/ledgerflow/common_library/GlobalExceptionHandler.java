

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler{


    @Override
    protected ResponseEntity<Object> handleExceptionInternal(
            Exception ex, Object body, HttpHeaders headers,
            HttpStatusCode status, WebRequest request) {
        HttpStatus http = HttpStatus.valueOf(status.value());
        return new ResponseEntity<>(
                body(http.name(), http.getReasonPhrase()), headers, status);
    }

    private ApiResponse<Void> body(String code, String message) {
        return ApiResponse.error(
                new ErrorResponse(code, message, MDC.get("traceId")));
    }

}