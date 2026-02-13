package tn.cepex.contract.service;

import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;

@Service
@RequiredArgsConstructor
public class MinioService {

    @Value("${application.minio.endpoint}")
    private String endpoint;
    @Value("${application.minio.access-key}")
    private String accessKey;
    @Value("${application.minio.secret-key}")
    private String secretKey;
    @Value("${application.minio.bucket-name}")
    private String bucketName;

    private MinioClient minioClient;

    private MinioClient getClient() {
        if (minioClient == null) {
            minioClient = MinioClient.builder()
                    .endpoint(endpoint)
                    .credentials(accessKey, secretKey)
                    .build();
        }
        return minioClient;
    }

    public String uploadFile(MultipartFile file, String path) throws Exception {
        MinioClient client = getClient();
        try (InputStream is = file.getInputStream()) {
            client.putObject(
                    PutObjectArgs.builder()
                            .bucket(bucketName)
                            .object(path)
                            .stream(is, file.getSize(), -1)
                            .contentType(file.getContentType())
                            .build()
            );
        }
        return endpoint + "/" + bucketName + "/" + path;
    }
}
